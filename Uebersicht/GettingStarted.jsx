// MacScreen first-run widget.
// This widget is intentionally self-contained and contains no external links.

export const command = "whoami";
export const refreshFrequency = false;

export const className = `
  top: 10%;
  right: 0;
  left: 0;
  width: 360px;
  box-sizing: border-box;
  margin: auto;
  padding: 28px;
  background: rgba(248, 246, 241, 0.96);
  color: #242424;
  font-family: -apple-system, BlinkMacSystemFont, Helvetica Neue, sans-serif;
  border: 1px solid rgba(0,0,0,0.12);
  border-radius: 12px;
  box-shadow: 0 8px 28px rgba(0,0,0,0.16);
  line-height: 1.5;

  h1 {
    font-size: 23px;
    font-weight: 600;
    margin: 0 0 12px;
  }

  p {
    font-size: 13px;
    margin: 0 0 10px;
  }

  em {
    font-style: normal;
    font-weight: 600;
  }
`;

export const render = ({ output }) => (
  <div>
    <h1>Welcome to MacScreen</h1>
    <p>Your desktop widgets are managed locally by MacScreen.</p>
    <p>Open <em>Open Widgets Folder</em> from the MacScreen menu to add or manage widgets.</p>
    <p>Use <em>Settings</em> to select your widgets folder and configure interaction and startup behavior.</p>
  </div>
);
