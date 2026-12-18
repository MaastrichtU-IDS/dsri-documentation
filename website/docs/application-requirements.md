---
id: application-requirements
title: Rules for applications and jobs on the DSRI
sidebar_label: Rules for applications and jobs
---

The DSRI is shared by many people, so we have a few rules for what you can run and how. They are checked automatically every time you create something in your project. If what you create breaks one of these rules, it won't be created, and you'll get an error message telling you what is wrong.

In short:

- Set CPU, memory and local disk space for every container.
- Use CephFS for persistent volumes, up to 10 TiB each.
- Add the SELinux setting to your own Deployments and Jobs.
- Let finished Jobs clean themselves up.
- Keep fewer than 50 unfinished Jobs per project.
- Let the cluster choose where your pods run.
- Use Deployments, not DeploymentConfigs.

:::tip Using our templates?
Workspaces started from the DSRI templates already follow these rules, so you don't need to change anything. This page matters most when you write your own YAML.
:::

Below you can find each rule and what it means for you.

## CPU and memory must be set

Every container needs a CPU and memory request and limit. The request is what you normally need, and the limit is the most your container is allowed to use. If your container uses more memory than its limit, it is stopped and restarted.

One container can request up to 32 CPU cores and 64 GB of memory, and its limits can go up to 80 CPU cores and 256 GB of memory.

For example, this container normally uses 1 CPU and 4 GB of memory, but may go up to 4 CPUs and 8 GB:

```yaml
resources:
  requests:
    cpu: "1"
    memory: 4Gi
    ephemeral-storage: 5Gi
  limits:
    cpu: "4"
    memory: 8Gi
    ephemeral-storage: 10Gi
```

We ask for this so the cluster knows where your work fits, and so one application can't take over a whole node.

## Local disk space must be set, up to 50 GB

Every container also needs a request and limit for ephemeral storage. This is the local disk space your container uses. It is wiped when the container restarts. You can use up to 50 GB per container.

If you work with large files or data you want to keep, use a persistent volume.

## Persistent volumes must use CephFS

When you create a persistent volume claim, set the storage class to `ocs-storagecluster-cephfs`. Please always set the storage class yourself: if you leave it empty, the block storage class is picked by default and your volume will be refused.

## A persistent volume can be up to 10 TiB

One persistent volume claim can ask for up to 10 TiB of storage. If your project needs more than that, contact us and we'll look at the options with you.

## Your own Deployments and Jobs need the SELinux setting

If you only use our templates, you can skip this part, because they already have it. If you write your own Deployments, Jobs or CronJobs, add `runtimeClassName: selinux` and the annotation `io.kubernetes.cri-o.TrySkipVolumeSELinuxLabel: "true"` to the pod template. Without it, your pods can take a long time to start when they have a large volume attached.

## Jobs have to clean up after themselves

Every Job must set `ttlSecondsAfterFinished`, so it is deleted automatically some time after it finishes.

## Up to 50 unfinished Jobs per project

A project can have up to 50 Jobs that haven't finished successfully, and this includes Jobs that failed. If you hit this limit, delete the failed Jobs you no longer need, and you can start new ones again.

## You can't choose which node your work runs on

The cluster decides where your pods run. You can't pin a pod to a specific node, either by setting `nodeName` or with node affinity. Pod affinity and anti-affinity are fine, for example to keep two of your pods on separate nodes.

You also don't need to add tolerations. The ones for GPUs are added for you when you request a GPU, and other tolerations are not allowed. 

## Use Deployments, not DeploymentConfigs

DeploymentConfigs are deprecated, and can no longer be created on the DSRI. Please use a Deployment instead. 

## Need something different?

If one of these rules stops you from doing your work, please get in touch. You can find all the ways to reach us on our [contact page](/contact). Tell us your project name, which rule is in the way and what you're trying to do, and we'll look at it.