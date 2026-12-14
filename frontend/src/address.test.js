import { describe, it, expect } from 'vitest'
import { formatAddress } from './address.js'

describe('formatAddress', () => {
  it('3 碼郵遞區號後補空格', () => {
    expect(formatAddress('265台灣宜蘭縣羅東鎮')).toBe('265 台灣宜蘭縣羅東鎮')
  })
  it('5 碼郵遞區號後補空格', () => {
    expect(formatAddress('26541宜蘭縣羅東鎮')).toBe('26541 宜蘭縣羅東鎮')
  })
  it('6 碼郵遞區號後補空格', () => {
    expect(formatAddress('265001台灣宜蘭縣羅東鎮')).toBe('265001 台灣宜蘭縣羅東鎮')
  })
  it('已有空格者不變', () => {
    expect(formatAddress('265 台灣宜蘭縣羅東鎮')).toBe('265 台灣宜蘭縣羅東鎮')
  })
  it('沒有郵遞區號者不變', () => {
    expect(formatAddress('宜蘭縣羅東鎮民權路1號')).toBe('宜蘭縣羅東鎮民權路1號')
  })
  it('郵遞區號位數不符（4 碼、7 碼）不變', () => {
    expect(formatAddress('2651台灣宜蘭縣')).toBe('2651台灣宜蘭縣')
    expect(formatAddress('2650011台灣宜蘭縣')).toBe('2650011台灣宜蘭縣')
  })
  it('空值與非字串原樣回傳', () => {
    expect(formatAddress('')).toBe('')
    expect(formatAddress(null)).toBe(null)
    expect(formatAddress(undefined)).toBe(undefined)
  })
})
