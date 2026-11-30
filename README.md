# suniltolani

Personal website. Static HTML + CSS, tanpa build step.

## Jalankan lokal

Cukup buka `index.html` di browser, atau:

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000

## Deploy

Di-deploy ke Vercel. Setiap push ke branch `main` akan otomatis men-deploy ulang.

## Tab "In Action" (masih disembunyikan)

- Lihat sebelum tayang: https://suniltolani.com/?preview=in-action
- Isi ada di `in-action.json`. Foto ditaruh di `assets/in-action/`.
- Tayang kalau `"published": true` dan minimal ada satu foto.

```json
{
  "published": true,
  "items": [
    { "photo": "assets/in-action/nama-foto.jpg", "title": "Nama acara", "type": "Speaking", "place": "Kota" }
  ]
}
```
