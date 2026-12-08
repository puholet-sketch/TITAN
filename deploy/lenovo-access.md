# Доступ к Lenovo (общая шпаргалка ASUS → TITAN / СамоСтрой)

Агенты в workspace TITAN **не видят** чат СамоСтрой. Канон связи — здесь и в `.ai/CONTEXT.md`.  
Подробный серверный runbook СамоСтрой: `D:\projects\samostroy\docs\modules\lenovo-server.md`.

## Карточка хоста

| | |
|---|---|
| Имя | Lenovo V15-IIL · hostname `i5lenovo` · Ubuntu 24.04 |
| User | `sa` |
| LAN IP (DHCP Wi‑Fi) | **`192.168.1.39`** |
| SSH | порт `22`, ключ **только** `%USERPROFILE%\.ssh\id_samostroy_lenovo` |
| Pubkey comment | `samostroy-asus-deploy` |
| Alias в `~/.ssh/config` | `Host lenovo` (см. ниже) |
| RDP (LAN) | `192.168.1.39:3389` · user `sa` · xrdp |
| Репо TITAN | `/home/sa/titan` · API **`:3001`** |
| Репо СамоСтрой | `/home/sa/samostroy` · API **`:8787`** |
| CF tunnel | named `samostroy` / `ab87fe84-9ecf-4e30-9d72-239959d7eb3e` |
| Публично TITAN | https://api-titan.vzapare.ru → `:3001` |
| Публично СамоСтрой | https://api.vzapare.ru → `:8787` |

## SSH с ASUS (обязательно с ключом)

Без `-i id_samostroy_lenovo` OpenSSH может молча перебрать другие ключи и отвалиться — **не считать это «нет доступа»**.

```powershell
# короткий чек
ssh -i $env:USERPROFILE\.ssh\id_samostroy_lenovo -o BatchMode=yes -o ConnectTimeout=8 sa@192.168.1.39 "hostname; uptime"

# или после записи Host lenovo в ssh config:
ssh lenovo "hostname"
```

Синк TITAN:

```powershell
cd D:\projects\TITAN
.\deploy\sync-to-lenovo.ps1
```

## Как понять «жив / не жив»

| Проверка | Значит |
|---|---|
| `https://api.vzapare.ru/health` → `ok` | Lenovo **в сети интернету**, `cloudflared` + СамоСтрой API работают |
| `https://api-titan.vzapare.ru/health` → **502** | туннель жив, но контейнера `titan-api` на `:3001` нет / не отвечает |
| `ping 192.168.1.39` / SSH timeout | **LAN с ASUS недоступен** (сон, Wi‑Fi, другой IP) — deploy с ASUS невозможен, пока не восстановить SSH |
| ARP `6c-94-66-69-2e-1d` на `.39` | MAC Lenovo; если ping мёртв при живом CF — часто sleep/Wi‑Fi power-save или AP isolation |

Разбудить: открыть крышку / питание / RDP если порт 3389 отвечает / физически на месте.

## `~/.ssh/config` (ASUS)

```sshconfig
Host lenovo i5lenovo
  HostName 192.168.1.39
  User sa
  IdentityFile ~/.ssh/id_samostroy_lenovo
  IdentitiesOnly yes
  ConnectTimeout 8
```

Ключ **не копировать в git** TITAN. Он уже лежит на ASUS в `%USERPROFILE%\.ssh\`.

## Чего агенту TITAN не делать

- Не поднимать Docker TITAN на ASUS и не стартовать local trycloudflare для оплаты.
- Не ждать «магической» SSH из другого workspace — смотреть эту шпаргалку + `ping`/`ssh lenovo`.
- Секреты ЮKassa только в `~/titan/apps/api/.env` на Lenovo (или локальный `apps/api/.env` до sync), не в репозиторий.
