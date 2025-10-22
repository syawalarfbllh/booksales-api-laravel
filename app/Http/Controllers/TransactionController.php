<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    // Hanya ADMIN yang bisa lihat semua transaksi
    public function index()
    {
        $transactions = Transaction::with(['user', 'book'])->get();
        return response()->json($transactions);
    }

    // Hanya CUSTOMER login yang bisa membuat transaksi
    public function store(Request $request)
    {
        $request->validate([
            'book_id' => 'required|exists:books,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $transaction = Transaction::create([
            'user_id' => auth()->id(),
            'book_id' => $request->book_id,
            'quantity' => $request->quantity,
            'total' => $request->quantity * 10000, // contoh harga statis
        ]);

        return response()->json($transaction, 201);
    }

    // CUSTOMER login bisa lihat detail transaksi miliknya
    public function show($id)
    {
        $transaction = Transaction::with(['user', 'book'])->find($id);

        if (!$transaction) {
            return response()->json(['message' => 'Transaksi tidak ditemukan'], 404);
        }

        if (auth()->user()->role === 'customer' && $transaction->user_id !== auth()->id()) {
            return response()->json(['message' => 'Akses ditolak'], 403);
        }

        return response()->json($transaction);
    }

    // CUSTOMER login bisa update transaksi miliknya
    public function update(Request $request, $id)
    {
        $transaction = Transaction::find($id);

        if (!$transaction) {
            return response()->json(['message' => 'Transaksi tidak ditemukan'], 404);
        }

        if ($transaction->user_id !== auth()->id()) {
            return response()->json(['message' => 'Akses ditolak'], 403);
        }

        $transaction->update($request->only('quantity', 'total'));
        return response()->json($transaction);
    }

    // ADMIN bisa hapus transaksi
    public function destroy($id)
    {
        $transaction = Transaction::find($id);

        if (!$transaction) {
            return response()->json(['message' => 'Transaksi tidak ditemukan'], 404);
        }

        $transaction->delete();
        return response()->json(['message' => 'Transaksi dihapus']);
    }
}
