// Roda antes de tudo no start:prod. No Railway, o banco SQLite (/data/clube89.db) só fica salvo se houver
// um volume montado em /data. Sem ele, cada deploy começa com o banco vazio e apaga alunos e vendas.
// Por isso o servidor se recusa a subir: o deploy falha no healthcheck e o Railway mantém a versão anterior no ar.

const onRailway = Boolean(process.env.RAILWAY_PROJECT_ID || process.env.RAILWAY_ENVIRONMENT_NAME);
const mountPath = (process.env.RAILWAY_VOLUME_MOUNT_PATH || '').replace(/\/+$/, '');

if (onRailway && mountPath !== '/data') {
  console.error(
    mountPath
      ? `❌ O volume está montado em "${mountPath}", mas o banco fica em /data. No Railway, abra o volume e mude o Mount path para /data.`
      : '❌ Nenhum volume ligado a este serviço. No Railway, crie um Volume com Mount path /data (veja DEPLOY.md). Sem ele, cada deploy apagaria o banco.'
  );
  process.exit(1);
}

if (onRailway) console.log('💾 Volume persistente em /data encontrado.');
