---
id: deploy-ubuntu-desktop
title: Ubuntu VNC Desktop
---

Ubuntu VNC Desktop provides a full Ubuntu 22.04 LTS desktop environment (LXDE) accessible directly in your web browser. It is useful when you need a graphical interface for applications that do not have a web-based UI.

:::caution

This template is not activated by default in the DSRI catalog. Contact the [RCS](mailto:rcs-ub@maastrichtuniversity.nl) team, to have it enabled for your project.

:::

## Deploy

Once the template is enabled for your project, find **Ubuntu VNC Desktop** in the [DSRI Catalog](https://console.dsri.unimaas.nl/catalog/) (make sure the **Templates** checkbox is checked) and instantiate it with a password of your choice.

Login credentials:
- **Username**: `root`
- **Password**: the password you set when instantiating the template

:::info Filebrowser included

A Filebrowser is started next to your desktop, on the same storage, so you can upload and download files from the browser without using the desktop. Its URL is the one of your application with `-filebrowser` added to the name. Log in with `admin` and the same password as your desktop. Note that the username is `admin` for the Filebrowser, and `root` for the desktop. The folders `source`, `results` and `scripts` in `/root/persistent` are shared with it. See the [Filebrowser documentation](/docs/deploy-filebrowser) for details.

:::

## Persistent storage

Use the `/root/persistent` folder to store your data. Files kept in this directory survive pod restarts.