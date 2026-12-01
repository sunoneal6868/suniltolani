import { describe, expect, it } from 'vitest'

import { withStrictSsl } from '../src/db/connectionString'

describe('database address', () => {
  it('asks for full certificate checks where the address asked for require', () => {
    expect(withStrictSsl('postgresql://u:p@db.example.com/app?sslmode=require&channel_binding=require')).toBe(
      'postgresql://u:p@db.example.com/app?sslmode=verify-full&channel_binding=require',
    )
    expect(withStrictSsl('postgresql://u:p@db.example.com/app?channel_binding=require&sslmode=prefer')).toBe(
      'postgresql://u:p@db.example.com/app?channel_binding=require&sslmode=verify-full',
    )
    expect(withStrictSsl('postgresql://u:p@db.example.com/app?sslmode=verify-ca')).toBe('postgresql://u:p@db.example.com/app?sslmode=verify-full')
  })

  it('leaves other addresses alone', () => {
    for (const url of [
      'postgres://postgres:postgres@localhost:5432/studio_test',
      'postgresql://u:p@db.example.com/app?sslmode=verify-full',
      'postgresql://u:p@db.example.com/app?sslmode=disable',
      '',
    ])
      expect(withStrictSsl(url)).toBe(url)
  })
})
