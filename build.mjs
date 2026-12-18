import {build,context} from 'esbuild';
import {cp,mkdir,writeFile} from 'node:fs/promises';
const development=process.argv.includes('--serve');
await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
const {outputFiles}=await build({entryPoints:['src/render.jsx'],bundle:true,write:false,platform:'node',format:'cjs',target:'node22',define:{'process.env.NODE_ENV':'"production"'}});
const mod={exports:{}};
new Function('module','exports','require',outputFiles[0].text)(mod,mod.exports,(await import('node:module')).createRequire(import.meta.url));
const shell='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#ffffff"><meta name="description" content="Tennessee’s Web3 community portfolio. Telegram moderation, community operations and launch support, with selected work samples."><title>Tennessee · Web3 Community Portfolio</title><link rel="icon" href="./assets/mark.svg" type="image/svg+xml"></head><body style="margin:0;background:white;color:#101829;font:16px/1.45 system-ui,-apple-system,sans-serif"><div id="root">'+mod.exports.render()+'</div><script type="module" src="./app.js"></script></body></html>';
await writeFile('dist/index.html',shell);
const options={entryPoints:['src/client.jsx'],bundle:true,format:'esm',minify:!development,target:'es2020',sourcemap:development,outfile:'dist/app.js',define:{'process.env.NODE_ENV':development?'"development"':'"production"'}};
if(development){const ctx=await context(options);await ctx.watch();const {port}=await ctx.serve({servedir:'dist',host:'127.0.0.1',port:3000});console.log('Preview: http://127.0.0.1:'+port);process.once('SIGINT',async()=>{await ctx.dispose();process.exit(0)});}
else {await build(options);console.log('Built the React portfolio in dist/.');}
