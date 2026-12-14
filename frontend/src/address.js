// 顯示用：地址開頭的郵遞區號（3／5／6 碼）後補一個空格。只用於顯示，不改儲存的資料。
// 已有空格、或沒有郵遞區號的地址維持原樣。
const POSTCODE_PREFIX = /^(\d{3}|\d{5}|\d{6})(?=[^\s\d])/

export function formatAddress(address) {
  if (typeof address !== 'string') return address
  return address.replace(POSTCODE_PREFIX, '$1 ')
}
