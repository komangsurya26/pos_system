# POS Ticket API Contract

Dokumen ini mendefinisikan kontrak API awal untuk halaman POS Penjualan Tiket & Add-Ons.

Base URL:

```text
/api/v1
```

## 1. Bootstrap POS Ticket

Mengambil data awal layar kasir: tenant, role simulasi, kategori tiket, add-ons, booking DP, dan metode pembayaran.

```http
GET /api/v1/pos-ticket/bootstrap
```

Response `200`:

```json
{
  "transactionCode": "TRX-20260126-AUTO",
  "tenant": {
    "id": "tenant-kb-002",
    "name": "Gembira Loka Zoo",
    "code": "KB-002"
  },
  "tenants": [
    {
      "id": "tenant-kb-002",
      "name": "Gembira Loka Zoo",
      "code": "KB-002"
    }
  ],
  "simulatedRole": {
    "id": "company-admin",
    "name": "Company Admin",
    "scope": "Kebun Binatang"
  },
  "roles": [
    {
      "id": "company-admin",
      "name": "Company Admin",
      "scope": "Kebun Binatang"
    }
  ],
  "ticketType": "Regular",
  "ticketCategories": [
    {
      "id": "ticket-wni",
      "name": "WNI (Lokal)",
      "price": 100000,
      "quantity": 5
    }
  ],
  "addOns": [
    {
      "id": "addon-feed-giraffe",
      "name": "Beri Makan Jerapah",
      "category": "Pidding",
      "price": 50000,
      "quantity": 2
    }
  ],
  "bookingDeposit": {
    "bookingCode": "DP-350.000",
    "customerName": "Budi Santoso",
    "openedAmount": 1225000,
    "paidAmount": 350000
  },
  "paymentMethods": [
    {
      "id": "cash",
      "name": "Cash / Tunai",
      "amount": 0
    }
  ]
}
```

## 2. Price Preview

Menghitung ulang subtotal, grand total, DP, dan sisa bayar dari request transaksi. Dipakai ketika harga, diskon, quantity, atau metode pembayaran berubah.

```http
POST /api/v1/pos-ticket/price-preview
```

Request:

```json
{
  "tenantId": "tenant-kb-002",
  "ticketType": "Regular",
  "tickets": [
    {
      "id": "ticket-wni",
      "quantity": 5
    }
  ],
  "addOns": [
    {
      "id": "addon-feed-giraffe",
      "quantity": 2
    }
  ],
  "bookingCode": "BOOK-20260126-0001",
  "discount": {
    "note": "Promo sekolah",
    "amount": 0
  },
  "payments": [
    {
      "methodId": "cash",
      "amount": 0
    }
  ]
}
```

Response `200`:

```json
{
  "ticketSubtotal": 1050000,
  "addOnSubtotal": 175000,
  "subtotal": 1225000,
  "discountAmount": 0,
  "grandTotal": 1225000,
  "paidDeposit": 350000,
  "remainingPayment": 875000,
  "totalPaid": 0,
  "unpaidAmount": 875000,
  "items": [
    {
      "id": "ticket-wni",
      "type": "ticket",
      "label": "Tiket WNI",
      "quantity": 5,
      "unitPrice": 100000,
      "subtotal": 500000
    }
  ]
}
```

## 3. Create Transaction

Menyimpan transaksi final dan mengurangi stok/kuota add-ons jika berlaku.

```http
POST /api/v1/pos-ticket/transactions
```

Request:

```json
{
  "tenantId": "tenant-kb-002",
  "transactionCode": "TRX-20260126-AUTO",
  "customerName": "Budi Santoso",
  "ticketType": "Regular",
  "tickets": [
    {
      "id": "ticket-wni",
      "quantity": 5
    }
  ],
  "addOns": [
    {
      "id": "addon-feed-giraffe",
      "quantity": 2
    }
  ],
  "bookingCode": "BOOK-20260126-0001",
  "discount": {
    "note": "",
    "amount": 0
  },
  "payments": [
    {
      "methodId": "cash",
      "amount": 875000
    }
  ]
}
```

Response `201`:

```json
{
  "id": "sale-ticket-0001",
  "transactionCode": "TRX-20260126-AUTO",
  "status": "paid",
  "grandTotal": 1225000,
  "paidDeposit": 350000,
  "totalPaid": 875000,
  "receiptUrl": "/api/v1/pos-ticket/transactions/sale-ticket-0001/receipt"
}
```

## 4. Errors

Validation error:

```json
{
  "message": "Data transaksi tidak valid.",
  "errors": {
    "tickets.0.quantity": ["Quantity minimal 0."]
  }
}
```

Business rule error:

```json
{
  "message": "Pembayaran kurang dari sisa bayar.",
  "code": "PAYMENT_INSUFFICIENT"
}
```
