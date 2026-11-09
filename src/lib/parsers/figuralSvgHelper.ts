/**
 * Figural SVG Generator & Helper
 * Menghasilkan visualisasi SVG presisi tinggi untuk soal-soal kemampuan figural / gambar:
 * 1. Diagram Venn 3 Variabel (Hubungan Himpunan Kata)
 * 2. Matriks Figural 3x3 (Pola Perubahan Baris & Kolom)
 * 3. Rotasi Spasial Geometris (Pola 45°, 90°, 180°)
 * 4. Jaring-jaring Lipatan Kubus (Cube Net Folding)
 * 5. Analogi Bentuk (A : B = C : ?)
 */

export const FiguralSvg = {
  /**
   * Diagram Venn 3 Variabel (Hubungan Himpunan)
   * Tipe A: Tiga lingkaran saling lepas (tidak ada irisan)
   * Tipe B: Tiga lingkaran saling beririsan
   * Tipe C: Dua beririsan, satu terpisah
   * Tipe D: Himpunan bagian bertingkat (lingkaran dalam lingkaran)
   * Tipe E: Dua lingkaran di dalam satu lingkaran besar
   */
  vennOption(type: "A" | "B" | "C" | "D" | "E", size = 100): string {
    const s = size;
    const stroke = "#1E293B";
    const strokeWidth = 2.5;

    if (type === "A") {
      // 3 Lingkaran terpisah
      return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="28" cy="38" r="18" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC"/>
        <circle cx="72" cy="38" r="18" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC"/>
        <circle cx="50" cy="74" r="18" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC"/>
        <text x="50" y="96" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="bold" fill="#64748B">(A) Saling Lepas</text>
      </svg>`;
    }

    if (type === "B") {
      // Tiga lingkaran saling beririsan
      return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="42" r="24" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC" fill-opacity="0.6"/>
        <circle cx="60" cy="42" r="24" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC" fill-opacity="0.6"/>
        <circle cx="50" cy="62" r="24" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC" fill-opacity="0.6"/>
        <text x="50" y="96" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="bold" fill="#64748B">(B) Irisan Tiga</text>
      </svg>`;
    }

    if (type === "C") {
      // Dua beririsan, satu terpisah
      return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="36" cy="42" r="22" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC" fill-opacity="0.6"/>
        <circle cx="64" cy="42" r="22" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC" fill-opacity="0.6"/>
        <circle cx="50" cy="76" r="16" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC"/>
        <text x="50" y="96" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="bold" fill="#64748B">(C) Dua Irisan</text>
      </svg>`;
    }

    if (type === "D") {
      // Himpunan bagian bertingkat (Konsentris)
      return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="46" r="38" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC"/>
        <circle cx="50" cy="48" r="25" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F1F5F9"/>
        <circle cx="50" cy="50" r="13" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#E2E8F0"/>
        <text x="50" y="96" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="bold" fill="#64748B">(D) Bertingkat</text>
      </svg>`;
    }

    // Tipe E: Dua lingkaran di dalam satu lingkaran besar (Disjoint inside Supersets)
    return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="46" r="38" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#F8FAFC"/>
      <circle cx="37" cy="48" r="14" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#E2E8F0"/>
      <circle cx="63" cy="48" r="14" stroke="${stroke}" stroke-width="${strokeWidth}" fill="#E2E8F0"/>
      <text x="50" y="96" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="bold" fill="#64748B">(E) Sub-himpunan</text>
    </svg>`;
  },

  /**
   * Render Soal Matriks Figural 3x3 dengan pola perubahan
   */
  matrix3x3(title = "Pola Matriks 3x3", patternType = "rotation"): string {
    return `<svg width="280" height="280" viewBox="0 0 280 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="280" height="280" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      
      <!-- Grid 3x3 Lines -->
      <line x1="93" y1="10" x2="93" y2="270" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>
      <line x1="186" y1="10" x2="186" y2="270" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>
      <line x1="10" y1="93" x2="270" y2="93" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>
      <line x1="10" y1="186" x2="270" y2="186" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>

      <!-- Baris 1: Segitiga berotasi 0°, 45°, 90° -->
      <g transform="translate(46, 51)">
        <polygon points="0,-25 22,18 -22,18" fill="#F97316" stroke="#C2410C" stroke-width="2"/>
        <circle cx="0" cy="-25" r="4" fill="#1E293B"/>
      </g>
      <g transform="translate(139, 51) rotate(45)">
        <polygon points="0,-25 22,18 -22,18" fill="#F97316" stroke="#C2410C" stroke-width="2"/>
        <circle cx="0" cy="-25" r="4" fill="#1E293B"/>
      </g>
      <g transform="translate(232, 51) rotate(90)">
        <polygon points="0,-25 22,18 -22,18" fill="#F97316" stroke="#C2410C" stroke-width="2"/>
        <circle cx="0" cy="-25" r="4" fill="#1E293B"/>
      </g>

      <!-- Baris 2: Persegi berotasi 0°, 45°, 90° -->
      <g transform="translate(46, 139)">
        <rect x="-18" y="-18" width="36" height="36" fill="#0EA5E9" stroke="#0369A1" stroke-width="2"/>
        <circle cx="-18" cy="-18" r="4" fill="#1E293B"/>
      </g>
      <g transform="translate(139, 139) rotate(45)">
        <rect x="-18" y="-18" width="36" height="36" fill="#0EA5E9" stroke="#0369A1" stroke-width="2"/>
        <circle cx="-18" cy="-18" r="4" fill="#1E293B"/>
      </g>
      <g transform="translate(232, 139) rotate(90)">
        <rect x="-18" y="-18" width="36" height="36" fill="#0EA5E9" stroke="#0369A1" stroke-width="2"/>
        <circle cx="-18" cy="-18" r="4" fill="#1E293B"/>
      </g>

      <!-- Baris 3: Segilima berotasi 0°, 45°, ? (135°) -->
      <g transform="translate(46, 227)">
        <polygon points="0,-22 20,-7 13,18 -13,18 -20,-7" fill="#10B981" stroke="#047857" stroke-width="2"/>
        <circle cx="0" cy="-22" r="4" fill="#1E293B"/>
      </g>
      <g transform="translate(139, 227) rotate(45)">
        <polygon points="0,-22 20,-7 13,18 -13,18 -20,-7" fill="#10B981" stroke="#047857" stroke-width="2"/>
        <circle cx="0" cy="-22" r="4" fill="#1E293B"/>
      </g>
      
      <!-- Kotak Target Tanya (?) -->
      <g transform="translate(196, 196)">
        <rect width="74" height="74" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5"/>
        <text x="37" y="47" text-anchor="middle" font-size="34" font-family="sans-serif" font-weight="900" fill="#D97706">?</text>
      </g>
    </svg>`;
  },

  /**
   * Jaring-jaring Lipatan Kubus Spasial
   */
  cubeNet(label = "Jaring-Jaring Kubus"): string {
    return `<svg width="260" height="200" viewBox="0 0 260 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="200" rx="12" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
      <!-- Sisi Atas (2) -->
      <rect x="90" y="20" width="40" height="40" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <circle cx="110" cy="40" r="8" fill="#1E293B"/>
      
      <!-- Sisi Kiri (1), Tengah (3), Kanan (4), Ujung (5) -->
      <rect x="50" y="60" width="40" height="40" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <line x1="55" y1="65" x2="85" y2="95" stroke="#1E293B" stroke-width="2.5"/>
      <line x1="85" y1="65" x2="55" y2="95" stroke="#1E293B" stroke-width="2.5"/>

      <rect x="90" y="60" width="40" height="40" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>
      <polygon points="110,65 125,95 95,95" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>

      <rect x="130" y="60" width="40" height="40" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <rect x="140" y="70" width="20" height="20" fill="#0EA5E9"/>

      <rect x="170" y="60" width="40" height="40" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <circle cx="180" cy="70" r="4" fill="#1E293B"/>
      <circle cx="200" cy="90" r="4" fill="#1E293B"/>

      <!-- Sisi Bawah (6) -->
      <rect x="90" y="100" width="40" height="40" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <line x1="95" y1="120" x2="125" y2="120" stroke="#1E293B" stroke-width="3"/>
      
      <text x="130" y="175" text-anchor="middle" font-size="11" font-family="sans-serif" font-weight="bold" fill="#475569">
        Jika jaring-jaring di atas dirangkai menjadi kubus, kubus manakah yang terbentuk?
      </text>
    </svg>`;
  },

  /**
   * Analogi Figural: Bentuk A -> Bentuk B = Bentuk C -> ?
   */
  analogySeries(): string {
    return `<svg width="340" height="110" viewBox="0 0 340 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="340" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

      <!-- Panel A: Lingkaran Luar, Segitiga Putih Dalam -->
      <rect x="15" y="15" width="60" height="60" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
      <circle cx="45" cy="45" r="22" fill="#0EA5E9" stroke="#0284C7" stroke-width="1.5"/>
      <polygon points="45,30 57,54 33,54" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>

      <!-- Panah Berubah Ke -->
      <text x="90" y="52" font-size="20" font-weight="bold" fill="#64748B">→</text>

      <!-- Panel B: Segitiga Luar Biru, Lingkaran Putih Dalam (Kebalikan Hirarki) -->
      <rect x="115" y="15" width="60" height="60" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
      <polygon points="45,28 65,58 25,58" fill="#0EA5E9" stroke="#0284C7" stroke-width="1.5" transform="translate(100, 0)"/>
      <circle cx="145" cy="48" r="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>

      <!-- Titik Dua Sama Dengan (::) -->
      <text x="195" y="52" font-size="22" font-weight="900" fill="#F97316">::</text>

      <!-- Panel C: Persegi Luar Hijau, Bintang Putih Dalam -->
      <rect x="225" y="15" width="60" height="60" rx="8" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
      <rect x="235" y="25" width="40" height="40" rx="4" fill="#10B981" stroke="#059669" stroke-width="1.5"/>
      <circle cx="255" cy="45" r="9" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>

      <!-- Panah Ke Tanda Tanya -->
      <text x="302" y="52" font-size="20" font-weight="bold" fill="#64748B">→</text>
      <text x="325" y="54" font-size="26" font-weight="900" fill="#D97706">?</text>

      <text x="170" y="98" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="semibold" fill="#64748B">
        Analogi Relasi: Pertukaran posisi dan warna lapisan objek geometris
      </text>
    </svg>`;
  },

  /**
   * Rotasi Spasial 2D: Bentuk Geometris Berputar 90° / 180°
   */
  spatialRotate(type = "A", size = 180): string {
    return `<svg width="${size}" height="${Math.round(size * 0.7)}" viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="240" height="140" rx="12" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
      <!-- Objek Awal (Kiri) -->
      <g transform="translate(60, 65)">
        <polygon points="0,-35 25,25 -25,25" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/>
        <line x1="0" y1="-35" x2="0" y2="10" stroke="#0EA5E9" stroke-width="3"/>
        <circle cx="-12" cy="15" r="5" fill="#0F172A"/>
      </g>
      <!-- Panah Rotasi 90° -->
      <g transform="translate(120, 65)">
        <path d="M -15,-10 A 20 20 0 0 1 15,10" fill="none" stroke="#F97316" stroke-width="2.5" stroke-dasharray="3 3"/>
        <polygon points="12,18 22,10 14,4" fill="#F97316"/>
        <text x="0" y="-18" text-anchor="middle" font-size="11" font-weight="extrabold" fill="#EA580C">+90°</text>
      </g>
      <!-- Objek Setelah Rotasi 90° (Kanan) -->
      <g transform="translate(180, 65) rotate(90)">
        <polygon points="0,-35 25,25 -25,25" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/>
        <line x1="0" y1="-35" x2="0" y2="10" stroke="#0EA5E9" stroke-width="3"/>
        <circle cx="-12" cy="15" r="5" fill="#0F172A"/>
      </g>
      <text x="120" y="128" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="bold" fill="#64748B">
        Rotasi 90° searah jarum jam (Clockwise)
      </text>
    </svg>`;
  },

  /**
   * Jaring-jaring Kubus & Proyeksi 3D
   */
  cubeFold(type = "B", size = 200): string {
    return `<svg width="${size}" height="${Math.round(size * 0.75)}" viewBox="0 0 260 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="170" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
      <!-- Sisi Kubus 3D Perspektif -->
      <g transform="translate(130, 80)">
        <!-- Sisi Atas -->
        <polygon points="0,-45 40,-25 0,-5 -40,-25" fill="#F1F5F9" stroke="#0F172A" stroke-width="2"/>
        <circle cx="0" cy="-25" r="8" fill="#F97316"/>
        <!-- Sisi Depan Kiri -->
        <polygon points="-40,-25 0,-5 0,40 -40,20" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
        <circle cx="-20" cy="8" r="5" fill="#0F172A"/>
        <!-- Sisi Depan Kanan -->
        <polygon points="0,-5 40,-25 40,20 0,40" fill="#CBD5E1" stroke="#0F172A" stroke-width="2"/>
        <rect x="12" y="10" width="16" height="16" fill="#0EA5E9" stroke="#0284C7" stroke-width="1.5"/>
      </g>
      <text x="130" y="152" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="bold" fill="#475569">
        Proyeksi Kubus 3D Hasil Lipatan Jaring
      </text>
    </svg>`;
  }
};

