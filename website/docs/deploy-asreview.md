---
id: deploy-asreview
title: ASReview LAB
---

[ASReview LAB](https://asreview.nl) is an open-source tool for systematic reviews. It uses active learning to show you the most relevant records first, so you can screen thousands of titles and abstracts much faster than by hand.

:::caution

This template is not activated by default in the DSRI catalog. Contact the [RCS](mailto:rcs-ub@maastrichtuniversity.nl) team, to have it enabled for your project.

:::

On the DSRI it runs from the [official ASReview image](https://github.com/asreview/asreview/pkgs/container/asreview), with user authentication backed by a PostgreSQL database. The template also deploys a file browser to manage your own input files and results.

## Deploy

Find the **ASReview LAB** template in the [DSRI Catalog](https://console.dsri.unimaas.nl/catalog/) (make sure the **Templates** checkbox is checked) and instantiate it with the following parameters:

- **Application name** - prefix for all created resources. Only change it if you want to run two ASReview servers in the same project
- **ASReview image** - the ASReview version to use
- **Email user 1 - 4** - login names of the 4 user accounts
- **Password user 1 - 4** - passwords of the 4 user accounts. Leave empty to generate a random password
- **Gunicorn workers**, **CPU limit** and **memory limit** - resources for the ASReview server
- **Storage sizes** - disk space for the ASReview projects and for the database

:::info Filebrowser included

A Filebrowser is started next to your ASReview LAB, on the same storage. Its URL is the one of your application with `-filebrowser` added to the name. Log in with `admin` and the same password as your JupyterLab. The folders `source`, `results` and `scripts` in `/home/jovyan/work/persistent` are shared with it. See the [Filebrowser documentation](/docs/deploy-filebrowser) for details.

:::

## User accounts

The template creates 4 accounts, so up to 4 people can use the same server. Each account only sees its own projects. Account creation from the login page is disabled.

The emails are only used as login names: ASReview never sends mail to them. You can keep the defaults (`asreview1@unimaas.nl` to `asreview4@unimaas.nl`) or replace them with real addresses.

If you set your own passwords, they must be at least 8 characters long and contain an uppercase letter, a lowercase letter and a digit. Otherwise the account is not created.

:::caution

Accounts and passwords are created the first time ASReview starts. Changing them afterwards in the secret on the DSRI does not change the ASReview login.

:::

### Find the passwords

All emails and passwords are stored in the `<app-name>-secrets` secret (`asreview-secrets` by default). In the DSRI web UI, go to **Search**, select the **Secret** resource, open `asreview-secrets` and click **Reveal values**.

The `asreview-generated` secret only contains internal keys for the database and the application; you do not need it.

## Usage of ASReview LAB

After labelling records, the model is retrained in the background. With large datasets this can take a few minutes: wait for it to finish rather than refreshing the page.

## File browser

The template also deploys a file browser, available through the `asreview-filebrowser` route. Log in with user `admin` and the password of user 1.

:::caution

Anyone with the password of user 1 can access the file browser.

:::

It gives access to the `persistent` folder with 3 sub-folders:

- `source` - your input files, e.g. datasets to screen
- `results` - exported results and screening files
- `scripts` - scripts, e.g. for ASReview simulations

The ASReview projects themselves are not visible in the file browser. Use the export function in ASReview LAB to get your results out.
