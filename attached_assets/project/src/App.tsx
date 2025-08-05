import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MessageCircle, 
  DollarSign, 
  Bell, 
  Users, 
  Star,
  Check,
  ArrowRight,
  Play,
  Smartphone,
  BarChart3,
  Clock,
  Shield,
  Zap,
  ChevronDown
} from 'lucide-react';
import { MobileNavigation } from './components/MobileNavigation';
import { MobileOptimizedButton } from './components/MobileOptimizedButton';
import { useMobileDetection } from './hooks/useMobileDetection';
import { trackPageView, trackFormSubmission } from './lib/supabase';

function App() {
  const [activePlan, setActivePlan] = useState('pro');
  const [email, setEmail] = useState('');
  const { isMobile, isTablet, screenSize } = useMobileDetection();

  useEffect(() => {
    // Track page view on component mount
    trackPageView('landing-page', navigator.userAgent);
  }, []);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      trackFormSubmission('newsletter', email);
      // Handle email submission logic here
      alert('ขอบคุณสำหรับความสนใจ! เราจะติดต่อกลับเร็วๆ นี้');
      setEmail('');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile-Optimized Navigation */}
      <MobileNavigation />

      {/* Hero Section - Mobile First */}
      <section className="relative bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-12 md:py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Mobile-optimized badge */}
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-3 py-2 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium mb-6 md:mb-8">
              <Zap className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
              <span className="text-center leading-tight">
                {isMobile ? 'ผสานรวม LINE Notification' : 'ผสานรวม LINE Notification เป็นแพลตฟอร์มแรกในไทย'}
              </span>
            </div>
            
            {/* Mobile-optimized headlines */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight px-2">
              <span className="block">จัดการโซเชียลมีเดีย</span>
              <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ครบจบในที่เดียว
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
              {isMobile 
                ? 'ไม่ต้องใช้หลายแอปอีกต่อไป ContentOS รวมทุกฟีเจอร์ที่คุณต้องการ พร้อมการแจ้งเตือนผ่าน LINE'
                : 'ไม่ต้องใช้หลายแอปอีกต่อไป ContentOS รวมทุกฟีเจอร์ที่คุณต้องการ พร้อมการแจ้งเตือนผ่าน LINE ที่คนไทยชื่นชอบ'
              }
            </p>
            
            {/* Mobile-optimized CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 md:space-x-6 mb-8 md:mb-12 px-4">
              <MobileOptimizedButton
                size={isMobile ? 'lg' : 'lg'}
                fullWidth={isMobile}
                trackingName="hero-primary-cta"
                trackingSection="hero"
                icon={ArrowRight}
              >
                {isMobile ? 'ทดลองใช้ฟรี 14 วัน' : 'เริ่มทดลองใช้ฟรี 14 วัน'}
              </MobileOptimizedButton>
              
              {!isMobile && (
                <button 
                  className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors py-3 px-4 rounded-lg hover:bg-white/50"
                  onClick={() => trackFormSubmission('video-view')}
                >
                  <Play className="w-5 h-5" />
                  <span>ดูวิดีโอแนะนำ (2 นาที)</span>
                </button>
              )}
            </div>
            
            {/* Mobile-optimized trust indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 md:space-x-8 text-xs md:text-sm text-gray-500 px-4">
              <div className="flex items-center space-x-2">
                <Shield className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span>ไม่ต้องใส่บัตรเครดิต</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span>ตั้งค่าได้ใน 5 นาที</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span>ใช้งานง่าย ไม่ซับซ้อน</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Mobile Optimized */}
      <section id="features" className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 px-2">
              ฟีเจอร์ครบครัน ตอบโจทย์ทุกความต้องการ
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              เพิ่มประสิทธิภาพการทำงาน ประหยัดเวลา และเพิ่มยอดขายด้วยเครื่องมือที่ออกแบบมาเพื่อคนไทยโดยเฉพาะ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Feature 1 - Content Calendar */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 md:p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">ปฏิทินคอนเทนต์อัจฉริยะ</h3>
              <p className="text-gray-600 mb-4 text-sm md:text-base leading-relaxed">
                วางแผนและจัดเตรียมคอนเทนต์ล่วงหน้าได้ 3 เดือน ไม่ต้องกังวลเรื่องลืมโพสต์ 
                ประหยัดเวลาได้มากถึง 15 ชั่วโมงต่อสัปดาห์
              </p>
              <div className="text-xs md:text-sm text-purple-600 font-semibold">
                ✓ โพสต์อัตโนมัติ ✓ วิเคราะห์เวลาที่ดีที่สุด ✓ เตรียมคอนเทนต์วันสำคัญ
              </div>
            </div>

            {/* Feature 2 - Pricing Page Builder */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 md:p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">เครื่องมือสร้างราคาสินค้า</h3>
              <p className="text-gray-600 mb-4 text-sm md:text-base leading-relaxed">
                สร้างหน้าแสดงราคาสินค้าและบริการที่สวยงาม เพิ่มความน่าเชื่อถือ 
                และช่วยเพิ่มยอดขายได้มากถึง 40% จากการทดสอบของลูกค้า
              </p>
              <div className="text-xs md:text-sm text-blue-600 font-semibold">
                ✓ เทมเพลตสวย ✓ ราคาในสกุลเงินไทย ✓ ปรับแต่งง่าย
              </div>
            </div>

            {/* Feature 3 - Comment Management */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 md:p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-6">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">จัดการคอมเมนต์ทุกแพลตฟอร์ม</h3>
              <p className="text-gray-600 mb-4 text-sm md:text-base leading-relaxed">
                ตอบคอมเมนต์ Facebook, Instagram, TikTok ในหน้าเดียว ไม่พลาดลูกค้า 
                ลดเวลาในการดูแลลูกค้าลง 70% พร้อมระบบแท็กและการแจ้งเตือน
              </p>
              <div className="text-xs md:text-sm text-green-600 font-semibold">
                ✓ รวมทุก Platform ✓ ตอบกลับรวดเร็ว ✓ ไม่พลาดข้อความ
              </div>
            </div>

            {/* Feature 4 - LINE Notification */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-100 p-6 md:p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 md:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-6">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">การแจ้งเตือนผ่าน LINE</h3>
              <p className="text-gray-600 mb-4 text-sm md:text-base leading-relaxed">
                รับการแจ้งเตือนทันทีเมื่อมีคอมเมนต์ใหม่ หรือคำสั่งซื้อผ่าน LINE 
                แอปที่คนไทยใช้กันมากที่สุด ไม่พลาดโอกาสขายแม้แต่นาทีเดียว
              </p>
              <div className="text-xs md:text-sm bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent font-semibold">
                ✓ เฉพาะไทยเท่านั้น ✓ แจ้งเตือนทันที ✓ ไม่พลาดลูกค้า
              </div>
            </div>

            {/* Feature 5 - User & Pricing Management */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 md:p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 md:col-span-2">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">ระบบจัดการทีมและราคา</h3>
              <p className="text-gray-600 mb-4 text-sm md:text-base leading-relaxed">
                เพิ่มทีมงาน กำหนดสิทธิ์การเข้าถึง และจัดการราคาสินค้าแบบมีระเบียบ 
                เหมาะสำหรับธุรกิจที่กำลังขยายตัว ประหยัดค่าใช้จ่ายในการจ้างคนเพิ่ม
              </p>
              <div className="text-xs md:text-sm text-indigo-600 font-semibold">
                ✓ เพิ่มทีมได้ไม่จำกัด ✓ กำหนดสิทธิ์ ✓ รายงานผลงาน
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section - Mobile Optimized */}
      <section id="testimonials" className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 px-2">
              ธุรกิจไทยที่เชื่อมั่นใน ContentOS
            </h2>
            <p className="text-lg md:text-xl text-gray-600 px-4">
              มากกว่า 2,500+ ธุรกิจเลือกใช้ ContentOS เพื่อเพิ่มยอดขายและประหยัดเวลา
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic text-sm md:text-base leading-relaxed">
                "หลังจากใช้ ContentOS ยอดขายเพิ่มขึ้น 60% ในเวลาแค่ 2 เดือน 
                การแจ้งเตือนผ่าน LINE ทำให้เราตอบลูกค้าได้เร็วขึ้นมาก ไม่พลาดออร์เดอร์เลย"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  น
                </div>
                <div className="ml-3 md:ml-4 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm md:text-base">คุณนัชชา สุขสันต์</p>
                  <p className="text-xs md:text-sm text-gray-500 truncate">เจ้าของร้าน Bella Beauty Salon</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic text-sm md:text-base leading-relaxed">
                "ประหยัดเวลาได้มากมาย ก่อนหน้านี้ต้องใช้ 5-6 แอป ตอนนี้ใช้แค่ ContentOS เดียว 
                ฟีเจอร์ปฏิทินคอนเทนต์ช่วยวางแผนได้ล่วงหน้า ไม่ต้องนั่งคิดคอนเทนต์ทุกวัน"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  ส
                </div>
                <div className="ml-3 md:ml-4 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm md:text-base">คุณสมชาย กิจวัฒนา</p>
                  <p className="text-xs md:text-sm text-gray-500 truncate">ผู้จัดการ SomThai Restaurant</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic text-sm md:text-base leading-relaxed">
                "เราขาย handmade online ด้วยทีมเล็กๆ ContentOS ช่วยให้เราดูเหมือนธุรกิจใหญ่ 
                ระบบแจ้งเตือน LINE ทำให้ลูกค้าประทับใจในการบริการ"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  ป
                </div>
                <div className="ml-3 md:ml-4 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm md:text-base">คุณปรีดา หัตถกรรม</p>
                  <p className="text-xs md:text-sm text-gray-500 truncate">ผู้ก่อตั้ง Preeda Handmade</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section - Mobile Optimized */}
          <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-purple-600 mb-2">2,500+</div>
              <div className="text-gray-600 text-sm md:text-base">ธุรกิจที่เชื่อมั่น</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-600 mb-2">15 ชม.</div>
              <div className="text-gray-600 text-sm md:text-base">ประหยัดเวลาต่อสัปดาห์</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-green-600 mb-2">45%</div>
              <div className="text-gray-600 text-sm md:text-base">เพิ่มยอดขายเฉลี่ย</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-orange-600 mb-2">98%</div>
              <div className="text-gray-600 text-sm md:text-base">ความพึงพอใจ</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section - Mobile Optimized */}
      <section id="pricing" className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 px-2">
              แพ็กเกจที่เหมาะกับทุกขนาดธุรกิจ
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 px-4">
              เริ่มต้นฟรี 14 วัน ไม่ต้องใส่บัตรเครดิต ยกเลิกได้ตลอดเวลา
            </p>
            
            <div className="inline-flex items-center bg-gray-100 rounded-lg p-1 mx-4">
              <button 
                className={`px-3 py-2 md:px-4 md:py-2 rounded-md text-sm font-medium transition-all ${
                  activePlan === 'monthly' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
                }`}
                onClick={() => setActivePlan('monthly')}
              >
                รายเดือน
              </button>
              <button 
                className={`px-3 py-2 md:px-4 md:py-2 rounded-md text-sm font-medium transition-all ${
                  activePlan === 'yearly' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
                }`}
                onClick={() => setActivePlan('yearly')}
              >
                รายปี (ประหยัด 20%)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 md:p-8 hover:border-purple-300 transition-colors">
              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">แพ็กเกจเริ่มต้น</h3>
                <p className="text-gray-500 mb-4 text-sm md:text-base">เหมาะสำหรับธุรกิจเล็ก</p>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">
                  {activePlan === 'monthly' ? '฿990' : '฿792'}
                  <span className="text-sm md:text-base font-normal text-gray-500">/เดือน</span>
                </div>
                {activePlan === 'yearly' && (
                  <div className="text-xs md:text-sm text-green-600 font-medium">ประหยัด ฿2,376 ต่อปี</div>
                )}
              </div>
              
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>จัดการ 3 แพลตฟอร์ม</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>ปฏิทินคอนเทนต์</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>การแจ้งเตือน LINE</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>ผู้ใช้งาน 1 คน</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>รายงานพื้นฐาน</span>
                </li>
              </ul>
              
              <MobileOptimizedButton
                variant="outline"
                fullWidth
                trackingName="starter-plan-cta"
                trackingSection="pricing"
              >
                เริ่มทดลองใช้ฟรี
              </MobileOptimizedButton>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-2xl p-6 md:p-8 transform scale-100 md:scale-105 shadow-2xl relative order-first md:order-none">
              <div className="absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-400 text-yellow-900 px-3 py-1 md:px-4 md:py-1 rounded-full text-xs md:text-sm font-bold">
                  แนะนำ
                </span>
              </div>
              
              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-lg md:text-xl font-bold mb-2">แพ็กเกจโปร</h3>
                <p className="text-purple-100 mb-4 text-sm md:text-base">เหมาะสำหรับธุรกิจกำลังเติบโต</p>
                <div className="text-2xl md:text-3xl font-bold">
                  {activePlan === 'monthly' ? '฿1,990' : '฿1,592'}
                  <span className="text-sm md:text-base font-normal text-purple-200">/เดือน</span>
                </div>
                {activePlan === 'yearly' && (
                  <div className="text-xs md:text-sm text-yellow-300 font-medium">ประหยัด ฿4,776 ต่อปี</div>
                )}
              </div>
              
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <span>จัดการ 10 แพลตฟอร์ม</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <span>ปฏิทินคอนเทนต์ขั้นสูง</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <span>การแจ้งเตือน LINE แบบ Premium</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <span>ผู้ใช้งาน 5 คน</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <span>รายงานแบบละเอียด</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <span>เครื่องมือสร้างราคาสินค้า</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 mr-3 flex-shrink-0" />
                  <span>AI แนะนำเวลาโพสต์</span>
                </li>
              </ul>
              
              <MobileOptimizedButton
                variant="secondary"
                fullWidth
                trackingName="pro-plan-cta"
                trackingSection="pricing"
              >
                เริ่มทดลองใช้ฟรี
              </MobileOptimizedButton>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 md:p-8 hover:border-purple-300 transition-colors">
              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">แพ็กเกจองค์กร</h3>
                <p className="text-gray-500 mb-4 text-sm md:text-base">เหมาะสำหรับธุรกิจขนาดใหญ่</p>
                <div className="text-2xl md:text-3xl font-bold text-gray-900">
                  {activePlan === 'monthly' ? '฿3,990' : '฿3,192'}
                  <span className="text-sm md:text-base font-normal text-gray-500">/เดือน</span>
                </div>
                {activePlan === 'yearly' && (
                  <div className="text-xs md:text-sm text-green-600 font-medium">ประหยัด ฿9,576 ต่อปี</div>
                )}
              </div>
              
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>จัดการไม่จำกัดแพลตฟอร์ม</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>ฟีเจอร์ครบทุกอย่าง</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>ผู้ใช้งานไม่จำกัด</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>API สำหรับ Integration</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>การสนับสนุนแบบ Priority</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>ตั้งค่าเองได้</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <Check className="w-4 h-4 md:w-5 md:h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span>อบรมการใช้งาน</span>
                </li>
              </ul>
              
              <MobileOptimizedButton
                variant="outline"
                fullWidth
                trackingName="enterprise-plan-cta"
                trackingSection="pricing"
              >
                ติดต่อเราเพื่อราคาพิเศษ
              </MobileOptimizedButton>
            </div>
          </div>

          {/* Money Back Guarantee - Mobile Optimized */}
          <div className="text-center mt-8 md:mt-12 px-4">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-3 md:px-6 md:py-3 rounded-full text-sm md:text-base">
              <Shield className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
              <span className="font-semibold">รับประกันความพึงพอใจ 30 วัน หรือคืนเงิน 100%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section - Mobile Optimized */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            รับข้อมูลข่าวสารและเทคนิคการตลาดออนไลน์
          </h2>
          <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base px-4">
            สมัครรับข้อมูลเทคนิคการตลาดออนไลน์และอัปเดตฟีเจอร์ใหม่ๆ ของ ContentOS
          </p>
          
          <form onSubmit={handleEmailSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="กรอกอีเมลของคุณ"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
                required
              />
              <MobileOptimizedButton
                type="submit"
                trackingName="newsletter-signup"
                trackingSection="newsletter"
                fullWidth={isMobile}
              >
                สมัครรับข้อมูล
              </MobileOptimizedButton>
            </div>
          </form>
        </div>
      </section>

      {/* Final CTA Section - Mobile Optimized */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 px-2">
            พร้อมที่จะเพิ่มยอดขายและประหยัดเวลาแล้วหรือยัง?
          </h2>
          <p className="text-lg md:text-xl mb-6 md:mb-8 text-purple-100 px-4">
            เข้าร่วมกับธุรกิจไทยกว่า 2,500+ ราย ที่เชื่อมั่นใน ContentOS
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 md:space-x-6 mb-6 md:mb-8 px-4">
            <MobileOptimizedButton
              variant="secondary"
              size="lg"
              fullWidth={isMobile}
              trackingName="final-cta-primary"
              trackingSection="final-cta"
              icon={ArrowRight}
            >
              เริ่มทดลองใช้ฟรี 14 วัน
            </MobileOptimizedButton>
            
            <MobileOptimizedButton
              variant="outline"
              size="lg"
              fullWidth={isMobile}
              trackingName="final-cta-phone"
              trackingSection="final-cta"
              icon={Smartphone}
              className="border-white text-white hover:bg-white hover:text-purple-600"
            >
              โทร 02-123-4567
            </MobileOptimizedButton>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-xs md:text-sm text-purple-200 px-4">
            <div className="flex items-center space-x-2">
              <Check className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
              <span>ไม่ต้องใส่บัตรเครดิต</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
              <span>ยกเลิกได้ตลอดเวลา</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
              <span>การสนับสนุนภาษาไทย 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Mobile Optimized */}
      <footer className="bg-gray-900 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">C</span>
                </div>
                <span className="text-xl font-bold">ContentOS</span>
              </div>
              <p className="text-gray-400 mb-4 text-sm md:text-base leading-relaxed">
                แพลตฟอร์มจัดการคอนเทนต์และโซเชียลมีเดียที่ออกแบบมาเพื่อคนไทยโดยเฉพาะ
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm md:text-base">ผลิตภัณฑ์</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li><button onClick={() => scrollToSection('#features')} className="hover:text-white transition-colors">ฟีเจอร์</button></li>
                <li><button onClick={() => scrollToSection('#pricing')} className="hover:text-white transition-colors">ราคา</button></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">การรวมระบบ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm md:text-base">การสนับสนุน</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li><a href="#" className="hover:text-white transition-colors">วิธีใช้งาน</a></li>
                <li><a href="#" className="hover:text-white transition-colors">คำถามที่พบบ่อย</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ติดต่อเรา</a></li>
                <li><a href="#" className="hover:text-white transition-colors">สถานะระบบ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-sm md:text-base">บริษัท</h4>
              <ul className="space-y-2 text-gray-400 text-sm md:text-base">
                <li><a href="#" className="hover:text-white transition-colors">เกี่ยวกับเรา</a></li>
                <li><a href="#" className="hover:text-white transition-colors">บล็อก</a></li>
                <li><a href="#" className="hover:text-white transition-colors">อาชีพ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ความเป็นส่วนตัว</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 md:mt-12 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-xs md:text-sm text-center md:text-left">
              © 2025 ContentOS. สงวนลิขสิทธิ์ทั้งหมด.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end space-x-4 md:space-x-6 text-xs md:text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                นโยบายความเป็นส่วนตัว
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                ข้อกำหนดการใช้งาน
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                คุกกี้
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;