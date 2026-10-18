// Gera o "PIX Copia e Cola" (BR Code estático) conforme o manual do Banco Central.

function field(id: string, value: string): string {
  return `${id}${value.length.toString().padStart(2, '0')}${value}`;
}

function normalize(text: string, maxLength: number): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9 ]/g, '')
    .toUpperCase()
    .trim()
    .slice(0, maxLength);
}

function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function buildPixCode(params: { key: string; merchantName: string; merchantCity: string; amount: number; txid: string }): string {
  const payload =
    field('00', '01') +
    field('26', field('00', 'br.gov.bcb.pix') + field('01', params.key.trim())) +
    field('52', '0000') +
    field('53', '986') +
    field('54', params.amount.toFixed(2)) +
    field('58', 'BR') +
    field('59', normalize(params.merchantName, 25)) +
    field('60', normalize(params.merchantCity, 15)) +
    field('62', field('05', params.txid.replace(/[^A-Za-z0-9]/g, '').slice(0, 25))) +
    '6304';
  return payload + crc16(payload);
}
