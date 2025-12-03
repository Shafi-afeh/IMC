# BOLOS Screen Documentation

## 📱 Complete Screen Flow & Features

---

## 1. Splash Screen
**File**: `index.html` - `#splash-screen`
**Purpose**: First impression with premium branding

### Features:
- **Animated Logo**: "BOLOS" with gradient effect
- **Particle Effects**: 8 floating gold particles
- **Tagline**: "Bayar UKT/SPP tanpa drama. Gak perlu ke keuangan lagi."
- **Loading Bar**: Animated progress indicator
- **Auto-transition**: 3 seconds → Login screen

### Animations:
- Logo glow effect (2s infinite)
- Particle floating (3s staggered)
- Loading bar progress (2s infinite)

---

## 2. Login Screen
**File**: `index.html` - `#login-screen`
**Purpose**: Secure student authentication

### Features:
- **NIM Input**: 10-digit student ID validation
- **Password Input**: Secure password field
- **Face ID Button**: Biometric authentication simulation
- **Gradient Background**: Navy → Emerald transition
- **Glassmorphism Form**: Frosted glass effect

### Face ID Flow:
1. Click "Login dengan Face ID"
2. Full-screen overlay with scanner
3. Scanning animation (1.5s)
4. Success confirmation
5. Auto-redirect to dashboard

---

## 3. Home Dashboard
**File**: `index.html` - `#home-screen`
**Purpose**: Main financial overview

### Hero Card:
- **Total Tagihan**: Rp 8.700.000 (bold display)
- **Due Date Chip**: "12 hari lagi" with countdown
- **Progress Bar**: 60% paid visualization
- **Amount Breakdown**: Rp 5.200.000 paid / Rp 3.500.000 remaining

### Action Cards:
1. **Bayar Sekarang** (Primary - Emerald gradient)
   - Icon: 💳
   - Direct payment flow
   
2. **Ajukan Cicilan/Dispensasi** (Secondary)
   - Icon: 📝
   - Special offers eligibility
   
3. **Status Pengajuan** (Tertiary)
   - Icon: 📊
   - Timeline view

### Activity Timeline:
- Latest payment confirmations
- Application status updates
- Color-coded dots (green/yellow/red)

---

## 4. Smart Payment Bottom Sheet
**File**: `index.html` - `#payment-sheet`
**Purpose**: Intelligent payment options

### Payment Options:
1. **Bayar Penuh**
   - Amount: Rp 3.500.000
   - Instant payment
   - One-tap selection

2. **Cicilan 3x**
   - Amount: Rp 1.167.000/bulan
   - Savings: Rp 200.000
   - Auto-calculated

3. **Dispensasi IPK ≥3.5**
   - Amount: Rp 2.800.000
   - Savings: Rp 700.000
   - GPA-based eligibility

### Interactions:
- Slide-up animation
- Hover effects with shadows
- Haptic feedback simulation
- Auto-eligibility detection

---

## 5. Dispensation Request Form
**File**: `index.html` - `#dispensation-form`
**Purpose**: Streamlined dispensation application

### Auto-filled Fields:
- Name: Ahmad Rizki
- NIM: 2021001234
- Faculty: Teknik Informatika
- GPA: 3.7

### User Inputs:
1. **Alasan Dispensasi** (Dropdown)
   - Terkena bencana alam
   - Orang tua kehilangan pekerjaan
   - Sakit berat
   - Beasiswa terhenti

2. **Upload Dokumen**
   - Camera/Gallery picker
   - KTM or SKTM upload
   - Preview functionality

3. **Catatan Singkat**
   - Textarea for explanation
   - Character limit: 500

### Submission:
- Confetti animation on success
- Auto-redirect to status tracker
- Push notification simulation

---

## 6. Payment Methods Selector
**File**: `index.html` - `#payment-methods`
**Purpose**: Multi-channel payment options

### Available Methods:
- **QRIS** 📱 - Universal QR code
- **Virtual Account** 🏦 - All major banks
- **GoPay** 💚 - Green branding
- **OVO** 💜 - Purple branding
- **ShopeePay** 🧡 - Orange branding
- **DANA** 💙 - Blue branding

### Features:
- **Countdown Timer**: 14:59 expiration
- **Grid Layout**: 2x3 responsive grid
- **Brand Colors**: Authentic e-wallet colors
- **Processing Simulation**: 2s success animation

---

## 7. Status Tracker Timeline
**File**: `index.html` - `#status-tracker`
**Purpose**: Application progress visualization

### Timeline States:
1. **Pengajuan Dikirim** ✅ (Completed)
   - Timestamp: 15 Nov 2024, 10:30
   
2. **Dokumen Diverifikasi** ✅ (Completed)
   - Timestamp: 15 Nov 2024, 14:20
   
3. **Proses Review Fakultas** 🔄 (Current)
   - Estimation: 2-3 hari
   - Pulsing animation
   
4. **Keputusan Akhir** ⏳ (Pending)
   - Waiting for review

### Visual Elements:
- Connected timeline dots
- Color-coded statuses
- Progress animations
- Detailed timestamps

---

## 8. BUDI AI Chatbot
**File**: `index.html` - `#budi-chatbot`
**Purpose**: Intelligent student assistant

### Floating Bubble:
- **Position**: Fixed bottom-right
- **Size**: 60px circular
- **Animation**: Bounce + pulse ring
- **Gradient**: Emerald → Gold
- **Icon**: 🤖 robot emoji

### Chat Window:
- **Size**: 350×500px
- **Header**: Bot info + online status
- **Messages**: Scrollable conversation
- **Input**: Text + voice buttons

### AI Capabilities:
1. **Tagihan Inquiry**
   ```
   User: Cek tagihan saya
   BUDI: Total tagihan kamu semester ini Rp 8.700.000. 
         Sudah dibayar Rp 5.200.000, sisa Rp 3.500.000. 
         Deadline masih 12 hari lagi! 📅
   ```

2. **Eligibility Check**
   ```
   User: Dispensation eligible
   BUDI: Berdasarkan data akademik kamu, kamu eligible untuk 
         dispensasi IPK ≥3.5! Kamu bisa hemat Rp 700.000. 
         Mau ajukan sekarang? 🎓
   ```

3. **Deadline Extension**
   ```
   User: Extend deadline
   BUDI: Kamu bisa extend deadline 7 hari dengan syarat 
         sudah bayar 50%. Status kamu memenuhi syarat. 
         Mau saya bantu proses? ⏰
   ```

### Features:
- **Quick Replies**: Pre-defined common questions
- **Voice Input**: Web Speech API integration
- **Typing Indicator**: "Budi sedang mengetip..."
- **Natural Language**: Bahasa Indonesia
- **Context Awareness**: Remembers conversation

---

## 🎨 Design System Details

### Typography Scale:
- **Logo**: 4rem (Splash), 2.5rem (Login)
- **Hero Amount**: 2.5rem
- **Card Headers**: 1.1rem
- **Body Text**: 0.9rem
- **UI Elements**: 0.8rem

### Spacing System:
- **XS**: 0.5rem (8px)
- **SM**: 0.8rem (12px)
- **MD**: 1rem (16px)
- **LG**: 1.5rem (24px)
- **XL**: 2rem (32px)
- **XXL**: 3rem (48px)

### Border Radius:
- **Small**: 8px (buttons, inputs)
- **Medium**: 12px (cards, modals)
- **Large**: 16px (action cards)
- **XL**: 20px (bottom sheets)
- **Full**: 50% (circles, avatar)

### Shadow System:
- **Subtle**: 0 4px 15px rgba(0,0,0,0.08)
- **Medium**: 0 8px 25px rgba(0,0,0,0.12)
- **Strong**: 0 10px 40px rgba(0,0,0,0.2)
- **Glow**: 0 0 0 4px rgba(0,208,156,0.2)

---

## 🚀 Animation Library

### Page Transitions:
- **Slide**: Right-to-left (0.5s cubic-bezier)
- **Fade**: Opacity 0→1 (0.3s ease)
- **Scale**: 0.9→1 (0.3s ease)

### Micro-interactions:
- **Hover**: Transform translateY(-2px)
- **Press**: Scale 0.98
- **Success**: Confetti particles
- **Loading**: Shimmer effects

### Keyframe Animations:
```css
@keyframes logoGlow
@keyframes float
@keyframes loading
@keyframes scan
@keyframes pulse
@keyframes bounce
@keyframes ring
@keyframes fall
```

---

## 📱 Responsive Breakpoints

### Mobile (iPhone 15 Pro):
- **Width**: 1290px
- **Height**: 2796px
- **Density**: 3x
- **Notch**: Safe area consideration

### Tablet:
- **Width**: 768px-1024px
- **Layout**: Grid adjustments
- **Typography**: Scale up

### Desktop:
- **Width**: 1024px+
- **Max-width**: 1200px centered
- **Mouse**: Hover states enabled

---

## 🔧 Technical Implementation

### State Management:
- **ScreenManager**: Navigation control
- **PaymentSystem**: Transaction handling
- **BudiChatbot**: AI conversation logic
- **FaceIDScanner**: Biometric simulation

### Performance:
- **Lazy Loading**: Components on demand
- **Debouncing**: Input validation
- **Throttling**: Scroll events
- **Memoization**: Cached responses

### Accessibility:
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Tab order
- **Color Contrast**: WCAG AA compliance
- **Focus States**: Visible indicators

---

## 🎯 User Experience Flow

### Primary Flow:
1. **Launch** → Splash (3s)
2. **Login** → NIM/Password or Face ID
3. **Dashboard** → View tagihan
4. **Payment** → Select method
5. **Confirmation** → Success notification

### Secondary Flow:
1. **Dashboard** → Ajukan Dispensasi
2. **Form** → Upload documents
3. **Submit** → Status tracker
4. **Track** → Timeline updates
5. **Approval** → Notification received

### Support Flow:
1. **Any Screen** → BUDI chat bubble
2. **Chat** → Ask question
3. **Response** → AI assistance
4. **Resolution** → Human transfer if needed

---

## 📊 Analytics & Metrics

### Key Performance Indicators:
- **Load Time**: < 2 seconds
- **Interaction Rate**: > 80%
- **Conversion Rate**: > 60%
- **Support Resolution**: < 2 minutes
- **User Satisfaction**: > 4.5/5

### Tracking Events:
- Screen views
- Button clicks
- Form submissions
- Payment attempts
- Chatbot interactions
- Error occurrences

---

**BOLOS — UKT selesai, hidup tenang.**
