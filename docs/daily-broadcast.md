# Daily broadcast subject and send

The daily post JSON is the source of truth for the email subject, including dollar amounts (`$25`, `$45`, and so on).

On 2026-12-02 the site post was correct, but the Resend broadcast subject went out as `Stahlwille 6600 VDE side cutters 5 (KC Tool compare-at 5)` instead of `Stahlwille 6600 VDE side cutters $25 (KC Tool compare-at $45)`. An unquoted shell heredoc expanded `$25` and `$45` as empty variables.

## Do this

From the repo root, after `content/daily/<YYYY-MM-DD>.json` is committed:

```sh
scripts/build-daily-broadcast.sh YYYY-MM-DD
```

That renders the HTML/text and writes `/tmp/daily-YYYY-MM-DD-broadcast.json` with `json.dump`. Check that the printed `subject` still has the dollar amounts.

Create the broadcast from the file (this does not send):

```sh
curl -sS -X POST https://api.resend.com/broadcasts \
  -H "Authorization: Bearer $RESEND_API_KEY" \
  -H "Content-Type: application/json" \
  -d @/tmp/daily-YYYY-MM-DD-broadcast.json
```

Read back the returned `subject`. Only then `POST /broadcasts/<id>/send`. Segment is the Off the Truck list (`1e8f39ac-feec-4bc0-b02f-5e22eb98181d`). Sender is `Off the Truck <deals@offthetruckhq.com>`.

## Do not do this

- Do not paste the subject into an unquoted heredoc (`cat <<EOF`), `eval`, `envsubst`, or an unquoted `bash -c` string. `$25` will become `5`.
- Do not build the POST body by interpolating `$subject` in the shell. Use the JSON file and `curl -d @file`.
- If you use the Resend connector, pass the subject from the payload JSON (for example `python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["subject"])' /tmp/daily-YYYY-MM-DD-broadcast.json`), not from a hand-typed or heredoc string.

Regression check: `python3 scripts/build-daily-broadcast-payload.py --self-test`.
