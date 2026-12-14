---
id: catalog-genomics
title: Genomics
---

## Trinity RNA-Seq

[Trinity](https://github.com/trinityrnaseq/trinityrnaseq/wiki) assembles transcript sequences from Illumina RNA-Seq data. It is a method for de novo reconstruction of transcriptomes from RNA-seq data.

### Deploy

Find the **Trinity RNA-Seq** template in the [DSRI Catalog](https://console.dsri.unimaas.nl/catalog/) (make sure the **Templates** checkbox is checked) and instantiate it with a **password** for the Filebrowser (see below). The template uses the Trinity RNA-Seq image hosted in the [UM IDS GitHub Container Registry](https://github.com/orgs/maastrichtu-ids/packages/container/package/trinityrnaseq).

:::info Filebrowser included

The template also starts a Filebrowser next to Trinity, on the same storage, so you can upload and download your data from the browser. Its URL is the one of your application with `-filebrowser` added to the name. Log in with `admin` and the password you set when instantiating. The folders `source`, `results` and `scripts` in `/usr/local/src/work` are shared with it. See the [Filebrowser documentation](/docs/deploy-filebrowser) for details.

:::

### Persistent storage

Use the `/usr/local/src/work` folder to store your data. You can find the persistent volumes in the DSRI web UI under **Administrator view** > **Storage** > **Persistent Volume Claims**.

### Particularities

Port `8787` is enabled in the container if you need to deploy additional applications.