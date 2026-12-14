---
id: catalog-imaging
title: Imaging Software
---

## CellProfiler

[CellProfiler](https://cellprofiler.org/home) is a cell image analysis tool for measuring and analyzing cell morphology and phenotypes from microscopy images.

### Deploy

Find the **CellProfiler** template in the [DSRI Catalog](https://console.dsri.unimaas.nl/catalog/) (make sure the **Templates** checkbox is checked)  and instantiate it with a **password** for the Filebrowser (see below). The template uses the [official CellProfiler image](https://hub.docker.com/r/cellprofiler/cellprofiler) from DockerHub.

:::info Filebrowser included

The template also starts a Filebrowser next to CellProfiler, on the same storage, so you can upload and download your images and results from the browser. Its URL is the one of your application with `-filebrowser` added to the name. Log in with `admin` and the password you set when instantiating. The folders `source`, `results` and `scripts` in `/usr/local/src` are shared with it. See the [Filebrowser documentation](/docs/deploy-filebrowser) for details.

:::

### Persistent storage

Use the `/usr/local/src/work` folder to store your data. You can find the persistent volumes in the DSRI web UI under **Administrator view** > **Storage** > **Persistent Volume Claims**.

### Particularities

CellProfiler runs in headless mode on the DSRI. Access it via the pod terminal in the DSRI web UI, or using:

```bash
oc rsh <pod-name>
```

Then run CellProfiler from the terminal:

```bash
cellprofiler --help
cellprofiler --run
cellprofiler --run-headless
```

For more information on using CellProfiler from the command line, see [this guide](https://carpenter-singh-lab.broadinstitute.org/blog/getting-started-using-cellprofiler-command-line).