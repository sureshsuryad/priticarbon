# PritiCarbon

A carbon credit registry and marketplace built with Django.

- **Project developers** register climate projects (forestry, renewables, cookstoves, …).
- **Registry admins** verify projects and issue credits in vintage batches
  (1 credit = 1 tonne CO₂e), each with a unique serial prefix.
- **Holders** sell credits on the marketplace, buy, transfer to other accounts,
  and **retire** them for a public retirement certificate.

Every movement of credits is an append-only `LedgerEntry`; balances are derived
from the ledger. All credit operations live in `registry/services.py` and run in
database transactions that lock the accounts involved, so credits can't be spent
twice. Credits listed for sale are reserved and can't be transferred or retired
until the listing is bought or cancelled.

## Quick start

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo      # optional demo data
python manage.py runserver
```

Open http://127.0.0.1:8000. With demo data, log in as `admin`, `developer` or
`buyer` (password `demo-pass-123`).

To create your own admin instead: `python manage.py createsuperuser`.

## Tests

```bash
python manage.py test
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `DJANGO_SECRET_KEY` | dev-only key | **Set this in production.** |
| `DJANGO_DEBUG` | `1` | Set to `0` in production. |
| `DJANGO_ALLOWED_HOSTS` | `localhost,127.0.0.1` | Comma-separated host names. |

## Layout

```
config/                 Django settings and root URLs
registry/models.py      Account, Project, CreditBatch, LedgerEntry, Listing
registry/services.py    issue / transfer / retire / list / buy (all ledger writes)
registry/views.py       Pages: home, dashboard, projects, marketplace, certificates
registry/admin.py       Admin: verify projects; ledger is read-only
registry/tests/         Service and view tests
```

## Not yet included

- Real payments (prices are recorded, settlement happens off-platform)
- Document uploads / third-party verification reports for projects
- REST API, email notifications, PostgreSQL configuration for deployment
