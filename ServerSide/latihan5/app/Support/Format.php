<?php

namespace App\Support;

use Illuminate\Support\Collection;

class Format
{
    public const MONTHS = [
        1 => 'Januari',
        2 => 'Februari',
        3 => 'Maret',
        4 => 'April',
        5 => 'Mei',
        6 => 'Juni',
        7 => 'Juli',
        8 => 'Agustus',
        9 => 'September',
        10 => 'Oktober',
        11 => 'November',
        12 => 'Desember',
    ];

    public const BAR_COLORS = [
        'linear-gradient(180deg, #fb923c, #f97316)',
        'linear-gradient(180deg, #5eead4, #0f766e)',
        'linear-gradient(180deg, #93c5fd, #2563eb)',
        'linear-gradient(180deg, #c4b5fd, #7c3aed)',
        'linear-gradient(180deg, #fda4af, #e11d48)',
    ];

    public static function money(int|float $amount, string $currencyCode = 'IDR'): string
    {
        $abs = abs((float) $amount);

        if (strtoupper($currencyCode) === 'USD') {
            return '$ ' . number_format($abs, 2, '.', ',');
        }

        return 'Rp ' . number_format($abs, 0, ',', '.');
    }

    public static function signedMoney(int|float $amount, string $currencyCode = 'IDR', bool $showPlus = false): string
    {
        if ($amount < 0) {
            return '− ' . self::money($amount, $currencyCode);
        }

        if ($showPlus && $amount > 0) {
            return '+ ' . self::money($amount, $currencyCode);
        }

        return self::money($amount, $currencyCode);
    }

    public static function totals(Collection $wallets, string $field): string
    {
        if ($wallets->isEmpty()) {
            return self::money(0, 'IDR');
        }

        $grouped = [];
        foreach ($wallets as $wallet) {
            $code = $wallet->currency_code;
            $grouped[$code] = ($grouped[$code] ?? 0) + (int) ($wallet->{$field} ?? 0);
        }

        $parts = [];
        foreach ($grouped as $code => $sum) {
            $parts[] = self::signedMoney($sum, $code);
        }

        return implode(' + ', $parts);
    }

    public static function initials(?string $name): string
    {
        $words = preg_split('/\s+/', trim((string) $name), -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $letters = array_map(
            fn (string $word) => mb_strtoupper(mb_substr($word, 0, 1)),
            array_slice($words, 0, 2)
        );

        $result = implode('', $letters);

        return $result !== '' ? $result : 'U';
    }

    public static function firstName(?string $name): string
    {
        $words = preg_split('/\s+/', trim((string) $name), -1, PREG_SPLIT_NO_EMPTY) ?: [];

        return $words[0] ?? 'User';
    }
}
