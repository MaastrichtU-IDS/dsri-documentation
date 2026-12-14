---
id: deploy-filebrowser
title: Filebrowser
---

Filebrowser provides a web UI to upload and download files to and from a persistent volume on the DSRI. It is useful when your application does not have a built-in file manager.

The DSRI uses [FileBrowser Quantum](https://filebrowserquantum.com), the actively maintained successor of the original Filebrowser project.

There are 2 ways to use it:

- **Together with a workspace**: most workspace templates (JupyterLab, RStudio, Visual Studio Code, MATLAB, ...) start a Filebrowser next to your workspace, on the same storage. See [Filebrowser with your workspace](#filebrowser-with-your-workspace).
- **On its own**: deploy the **File Browser for existing storage** template to browse a persistent volume that already exists. See [Deploy](#deploy).

:::caution

The standalone Filebrowser can only be deployed on an **existing** Persistent Volume Claim. Make sure you have one before deploying. Contact the DSRI team at [rcs-ub@maastrichtuniversity.nl](mailto:rcs-ub@maastrichtuniversity.nl) if you need one created.

:::

## Deploy

Find the **File Browser for existing storage** template in the [DSRI Catalog](https://console.dsri.unimaas.nl/catalog/) (make sure the **Templates** checkbox is checked) and instantiate it with the following parameters:

1. **Application name** - must be unique within your project. It will be used to generate the application URL.
2. **Password** - the password to log in to Filebrowser, with at least 6 characters. Write it as plain text, there is no need to hash it. There is no default password.
3. **Storage name** - the name of the Persistent Volume Claim (PVC) to expose. Find it under **Deployments** > **Storage** panel, or in the DSRI web UI under **Administrator view** > **Storage** > **Persistent Volume Claims**.
4. **Storage subpath** - the subfolder within the PVC to expose. Leave empty to expose the root of the volume.

The **Filebrowser Docker image** parameter can be left to its default value.

:::info Login

Open the application URL and log in with the username `admin` and the password you defined when deploying.

:::

## Filebrowser with your workspace

Most workspace templates start a Filebrowser together with your workspace, so you can upload and download files from your browser without extra setup. This includes the JupyterLab, RStudio, Visual Studio Code, MATLAB, CellProfiler, Trinity RNA-Seq, GraphDB and Ubuntu desktop templates. The template description tells you if a Filebrowser is included.

- The Filebrowser has **its own URL**: the one of your application with `-filebrowser` at the end. Find it in the **Topology** view, or in **Networking** > **Routes** in the DSRI web UI.
- Log in with the username `admin` and **the same password as your workspace**.
- The workspace and the Filebrowser use the **same persistent storage**: files uploaded in one are visible in the other.
- The folders `source`, `results` and `scripts` are created automatically in the persistent storage. We recommend to use them to organize your work.
- For the **GraphDB** and **Virtuoso** databases the Filebrowser only shows a dedicated `filebrowser` folder, not the database files.

## First login and restarts

:::info Notice "a new database was created on startup"

On your first login, Filebrowser can show a notice saying that **a new database was created on startup**. This is expected: it is Filebrowser creating its own small settings database. Your files are not affected, you can acknowledge the notice and continue. The notice can appear again after the Filebrowser is restarted.

![Filebrowser notice: a new database was created on startup](/img/filebrowser-new-database-notice.png)

:::

This settings database is temporary. Settings changed in the Filebrowser web UI (such as a new user or a changed password) are **lost when the Filebrowser restarts**. Your files stay in the persistent storage. To change the password, update the password of the application instead.

## Persistent storage

Filebrowser mounts directly onto an existing PVC - it does not create new storage. To connect multiple applications to the same storage, add the existing PVC to each application via **Deployments** > **Storage** panel.

For more details on creating and connecting persistent storage, see the [Storage documentation](https://maastrichtu-ids.github.io/dsri-documentation/docs/openshift-storage/#create-the-persistent-storage).

## Particularities

### Storage access modes

The DSRI uses [OpenShift Container Storage](https://www.openshift.com/products/container-storage/) (`OCS`) based on [Ceph](https://ceph.io/ceph-storage/), which offers two access modes:

- **ReadWriteMany (RWX)** - the volume can be mounted on multiple nodes simultaneously. Use this when possible.
- **ReadWriteOnce (RWO)** - the volume can only be mounted on one node at a time. If that node fails, the volume cannot be remounted on another node until the pod is force-deleted.