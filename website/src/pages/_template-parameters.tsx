import React, { useState } from 'react';

type Group = 'common' | 'shared' | 'specific';

interface Field {
  id: string;
  group: Group;
  label: string;
  required: boolean;
  value: string;
  help: string;
  details: React.ReactNode;
  usedIn?: string;
  example?: string;
  avoid?: string;
}

const groups: { id: Group; title: string }[] = [
  { id: 'common', title: 'Common fields' },
  { id: 'shared', title: 'Optional and shared fields' },
  { id: 'specific', title: 'Template-specific fields' },
];

const fields: Field[] = [
  // Common
  {
    id: 'namespace', group: 'common', label: 'Namespace', required: true, value: 'my-project',
    help: 'The project the application is created in.',
    details: <>Pre-filled with the project you are in. If you have more than one project, check it before you click <strong>Instantiate</strong>.</>,
  },
  {
    id: 'app-name', group: 'common', label: 'Application name', required: true, value: 'jupyterlab',
    help: 'Must be without spaces (use -), and unique in the project.',
    details: <>Used to name the pod, the storage and the URL of your application. Use lowercase letters, numbers and <code>-</code>, start with a letter, and keep it short. If you deploy the same template twice in one project, give each a different name.</>,
    example: 'jupyter-thesis',
    avoid: 'My_Notebook',
  },
  {
    id: 'image', group: 'common', label: 'Docker image', required: true, value: 'ghcr.io/maastrichtu-ids/jupyterlab:latest',
    help: 'Check the description on the right for more details about available images.',
    details: <>The label includes the application's name, for example <em>RStudio Docker image</em> or <em>Jupyter notebook Docker image</em>. It is pre-filled with the image maintained by the RCS team. The template description on the right of the form lists the other images you can use.</>,
  },
  {
    id: 'storage', group: 'common', label: 'Storage size', required: true, value: '10Gi',
    help: 'Size of the storage allocated to the persistent storage.',
    details: <>The size of the persistent volume created for your data. Defaults range from <code>5Gi</code> to <code>20Gi</code> depending on the template. Only data in the persistent folder survives a restart of the pod. Each application page says where that folder is.</>,
    example: '10Gi',
    avoid: '10 GB',
  },
  {
    id: 'password', group: 'common', label: 'Password', required: true, value: '••••••••••',
    help: 'The password to access the web UI.',
    details: <>The password you use to log in. In some templates it is called <em>Notebook password</em> or <em>token</em>. RStudio always uses the username <code>root</code>, as shown in the template description on the right of the form. In Ubuntu desktops it is also the password of your user. In workspaces that include a <strong>Filebrowser</strong> it is also the password of the Filebrowser, with the username <code>admin</code>. In templates without a web interface of their own, such as CellProfiler, Trinity RNA-Seq or GraphDB, it is only the password of the Filebrowser. Use at least 6 characters.</>,
  },

  // Optional and shared
  {
    id: 'git-url', group: 'shared', label: 'Git repository URL', required: false, value: '',
    help: 'A git repository to clone in the workspace (optional).',
    details: <>The repository is cloned when the workspace starts. If it contains a <code>requirements.txt</code> or <code>packages.txt</code>, those are installed automatically.</>,
    usedIn: 'JupyterLab',
    example: 'https://github.com/my-org/my-repo.git',
  },
  {
    id: 'git-name', group: 'shared', label: 'Git name', required: true, value: 'default',
    help: 'Sets git config --global user.name.',
    details: <>Your name as it appears on your commits. Replace <code>default</code> with your own name.</>,
    usedIn: 'JupyterLab, JupyterLab GPU',
    example: 'Jane Doe',
  },
  {
    id: 'git-email', group: 'shared', label: 'Git email', required: true, value: 'default@maastrichtuniversity.nl',
    help: 'Sets git config --global user.email.',
    details: <>The email address linked to your commits. Use the same address as your GitHub or GitLab account.</>,
    usedIn: 'JupyterLab, JupyterLab GPU',
  },
  {
    id: 'pvc', group: 'shared', label: 'Persistent Volume Claim', required: true, value: '',
    help: 'The name of an existing Persistent Volume Claim to mount.',
    details: <>Templates ending in <em>existing PVC</em> reuse storage you already have instead of creating new storage. The name is usually the same as the application that created it. Find it in <strong>Search</strong> &rarr; <strong>Resources</strong> &rarr; <strong>PersistentVolumeClaim</strong>. Filebrowser calls this field <em>Storage name</em>.</>,
    usedIn: 'Existing PVC templates, Filebrowser',
  },
  {
    id: 'pull-policy', group: 'shared', label: 'Image pull policy', required: true, value: 'Always',
    help: 'Use Always to make sure the new image is pulled when you update it.',
    details: <>Keep <code>Always</code>, so a restart picks up the latest version of the image.</>,
    usedIn: 'JupyterLab GPU',
  },
  {
    id: 'filebrowser-image', group: 'shared', label: 'FileBrowser Docker image', required: true, value: 'ghcr.io/maastrichtu-library/filebrowser:quantum-2.1.0',
    help: 'Docker image used for the FileBrowser.',
    details: <>The image of the Filebrowser that is started next to your workspace. Keep the default.</>,
    usedIn: 'Templates with a Filebrowser',
  },
  {
    id: 'openblas', group: 'shared', label: 'Number of threads for OpenBLAS', required: false, value: '1',
    help: 'Leave empty for the default of 64.',
    details: <>Limits the number of threads OpenBLAS uses for matrix operations in R. Restricting it can make computations faster. Set it to the number of CPU cores you actually use.</>,
    usedIn: 'RStudio',
  },

  // Template-specific
  {
    id: 'deployment-type', group: 'specific', label: 'Type of deployment', required: true, value: '-browser',
    help: '-browser or -vnc (virtual desktop).',
    details: <>Use <code>-browser</code> to run MATLAB in the browser, or <code>-vnc</code> for a full virtual desktop. Keep the leading dash.</>,
    usedIn: 'MATLAB',
  },
  {
    id: 'persistent-folder', group: 'specific', label: 'Persistent folder', required: true, value: '/home/matlab/persistent',
    help: 'Path to the persistent folder in the container.',
    details: <>The folder where your storage is mounted. Keep the default unless you have a reason to change it.</>,
    usedIn: 'MATLAB',
  },
  {
    id: 'filebrowser-password', group: 'specific', label: 'Application password', required: true, value: '••••••••••',
    help: 'The password to log in to the Filebrowser.',
    details: <>The password you use to log in to Filebrowser, with the username <code>admin</code>. Write it as plain text, there is no need to hash it. There is no default password. Use at least 6 characters.</>,
    usedIn: 'Filebrowser',
  },
  {
    id: 'storage-folder', group: 'specific', label: 'Storage folder', required: false, value: '',
    help: 'Leave empty to use the root folder of the storage.',
    details: <>A subfolder of the storage to show in Filebrowser, for example the folder of one application.</>,
    usedIn: 'Filebrowser',
  },
  {
    id: 'graphdb-memory', group: 'specific', label: 'GraphDB java memory', required: true, value: '8g',
    help: 'Maximum memory allocated to java for GraphDB.',
    details: <>Sets the Java heap size (<code>-Xms</code> and <code>-Xmx</code>). Use the format <code>8g</code>, not <code>8Gi</code>.</>,
    usedIn: 'GraphDB',
    example: '8g',
    avoid: '8Gi',
  },
  {
    id: 'virtuoso-db-path', group: 'specific', label: 'Database storage path', required: true, value: '/database',
    help: 'Change it to /data for the tenforce/virtuoso image.',
    details: <>The folder inside the container where Virtuoso keeps its database. Keep <code>/database</code> for the default OpenLink image.</>,
    usedIn: 'Virtuoso',
  },
  {
    id: 'virtuoso-graph', group: 'specific', label: 'Triplestore default graph', required: true, value: 'https://w3id.org/um/graph',
    help: 'The default graph used by the Virtuoso triplestore.',
    details: <>The graph your queries use when they don't name one. Set it to the URI of your own dataset.</>,
    usedIn: 'Virtuoso',
  },
  {
    id: 'virtuoso-url', group: 'specific', label: 'Triplestore public URL', required: true, value: 'https://w3id.org/um/data/',
    help: 'Only used for data added via the DAV Linked Data Platform.',
    details: <>The base URL for data you add through Virtuoso's Linked Data Platform. If you don't use that feature, keep the default.</>,
    usedIn: 'Virtuoso',
  },
  {
    id: 'virtuoso-log', group: 'specific', label: 'Triplestore log level', required: true, value: '0',
    help: '0 is minimum, 7 is maximum.',
    details: <>How much Virtuoso writes to the logs. Raise it only while debugging.</>,
    usedIn: 'Virtuoso',
  },
  {
    id: 'eessi-version', group: 'specific', label: 'EESSI version', required: true, value: '2026.06',
    help: 'EESSI version to initialize.',
    details: <>The version of the EESSI software stack loaded in the terminal. Keep the default unless you need software from another version.</>,
    usedIn: 'EESSI Terminal',
  },
  {
    id: 'terminal-user', group: 'specific', label: 'Terminal username', required: true, value: 'eessi',
    help: 'Username for the web terminal.',
    details: <>The username you log in with, together with the terminal password. If you leave the password empty, one is generated. You can read it from the application's Secret.</>,
    usedIn: 'EESSI Terminal',
  },
  {
    id: 'eessi-resources', group: 'specific', label: 'CPU, memory and ephemeral storage', required: true, value: '1 / 4 CPU · 2Gi / 8Gi',
    help: 'Requested amount and limit for each resource.',
    details: <>The <em>request</em> is reserved for you, the <em>limit</em> is the maximum your terminal can use. A process that goes over the memory limit is stopped. Ask only for what you need, so others can use the cluster too.</>,
    usedIn: 'EESSI Terminal',
  },
];

function TemplateForm(): JSX.Element {
  const [active, setActive] = useState('app-name');
  const field = fields.find(f => f.id === active)!;

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      border: '1px solid var(--ifm-color-emphasis-300)',
      borderRadius: 8,
      background: 'var(--ifm-background-surface-color)',
    }}>
      {/* Form replica */}
      <div style={{ flex: '1 1 300px', padding: '16px 18px', borderRight: '1px solid var(--ifm-color-emphasis-200)' }}>
        {groups.map((g, gi) => (
          <div key={g.id} style={{ marginTop: gi === 0 ? 0 : 36 }}>
            <div style={{ padding: '0 10px 8px', marginBottom: 10, borderBottom: '2px solid var(--ifm-color-primary)' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{g.title}</div>
            </div>
            {fields.filter(f => f.group === g.id).map(f => {
              const selected = f.id === active;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActive(f.id)}
                  aria-pressed={selected}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    font: 'inherit',
                    color: 'var(--ifm-font-color-base)',
                    background: selected ? 'var(--ifm-color-emphasis-100)' : 'transparent',
                    border: 'none',
                    borderLeft: `3px solid ${selected ? 'var(--ifm-color-primary)' : 'transparent'}`,
                    padding: '8px 10px',
                    marginBottom: 4,
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
                    {f.label}
                    {f.required && <span style={{ color: 'var(--ifm-color-danger)' }}> *</span>}
                  </span>
                  <span style={{
                    display: 'block',
                    minHeight: '2em',
                    fontSize: '0.85rem',
                    fontFamily: 'var(--ifm-font-family-monospace)',
                    border: `1px solid ${selected ? 'var(--ifm-color-primary)' : 'var(--ifm-color-emphasis-300)'}`,
                    borderRadius: 3,
                    padding: '5px 8px',
                    background: 'var(--ifm-background-color)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {f.value}
                  </span>
                  <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--ifm-color-emphasis-700)', marginTop: 3 }}>
                    {f.help}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Explanation, stays in view while scrolling the form */}
      <div style={{ flex: '1 1 260px' }}>
        <div style={{ position: 'sticky', top: 80, padding: '20px 22px' }} aria-live="polite">
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ifm-color-emphasis-700)', marginBottom: 4 }}>
            {field.required ? 'Required' : 'Optional'}
            {field.usedIn && <> · {field.usedIn}</>}
          </div>
          <div style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 10 }}>{field.label}</div>
          <p style={{ margin: '0 0 14px', lineHeight: 1.65 }}>{field.details}</p>
          {field.example && (
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Good: <code>{field.example}</code>
              {field.avoid && <> &nbsp;·&nbsp; Not valid: <code>{field.avoid}</code></>}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TemplateParameters(): JSX.Element {
  return (
    <div style={{ paddingBottom: '2rem' }}>
      <p style={{ fontSize: 'var(--ifm-font-size-base)', color: 'var(--ifm-font-color-base)', lineHeight: 1.7, margin: '0 0 1.5rem' }}>
        All DSRI templates follow the same structure, so the fields you fill in are largely the same whichever application you launch.
        Click a field in the form below to see what to enter. To find a template and open its form, see{' '}
        <a href="/docs/applications" style={{ fontWeight: 600 }}>How to launch a template</a>.
      </p>
      <TemplateForm />
    </div>
  );
}