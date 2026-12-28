const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('worldDesktop', true);
