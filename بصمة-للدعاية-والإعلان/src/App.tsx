import { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Edit, 
  Trash2, 
  Plus, 
  Instagram, 
  Phone, 
  MessageSquare, 
  Layout, 
  Palette, 
  Megaphone, 
  Users,
  Quote,
  Star,
  User,
  Menu,
  X,
  Upload,
  Save,
  Download,
  Code,
  FileCode,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { 
  db, 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signOut, 
  doc, 
  setDoc, 
  onSnapshot 
} from './firebase';
import { PortfolioItem, Service, SocialPost, Testimonial } from './types';
import initialData from './data.json';

const initialPortfolio: PortfolioItem[] = initialData.portfolio;
const initialServices: Service[] = initialData.services;
const initialTestimonials: Testimonial[] = initialData.testimonials;

const initialSocialPosts: SocialPost[] = [
  { id: '1', imageUrl: 'https://picsum.photos/seed/s1/500/500' },
  { id: '2', imageUrl: 'https://picsum.photos/seed/s2/500/500' },
  { id: '3', imageUrl: 'https://picsum.photos/seed/s3/500/500' },
  { id: '4', imageUrl: 'https://picsum.photos/seed/s4/500/500' },
];

// Components
const Navbar = ({ user }: { user: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold font-heading flex items-center gap-2">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <span className="text-white text-xl">B</span>
          </div>
          بصمة
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-accent transition-colors">الرئيسية</Link>
          <a href="/#portfolio" className="hover:text-accent transition-colors">أعمالنا</a>
          <a href="/#services" className="hover:text-accent transition-colors">خدماتنا</a>
          <Link to="/contact" className="hover:text-accent transition-colors">تواصل معنا</Link>
          {user && user.email === 'saberkhaled291@gmail.com' && (
            <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white" onClick={() => navigate('/admin')}>
              لوحة التحكم
            </Button>
          )}
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-primary border-t border-white/10 p-4 flex flex-col gap-4"
          >
            <Link to="/" onClick={() => setIsOpen(false)}>الرئيسية</Link>
            <a href="/#portfolio" onClick={() => setIsOpen(false)}>أعمالنا</a>
            <a href="/#services" onClick={() => setIsOpen(false)}>خدماتنا</a>
            <Link to="/contact" onClick={() => setIsOpen(false)}>تواصل معنا</Link>
            {user && user.email === 'saberkhaled291@gmail.com' && (
              <Button variant="outline" className="border-accent text-accent w-full" onClick={() => { navigate('/admin'); setIsOpen(false); }}>
                لوحة التحكم
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="pt-32 pb-20 bg-primary text-white overflow-hidden relative">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </div>
    
    <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight"
      >
        نصنع <span className="text-accent">بصمتك</span> باحتراف
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl"
      >
        نحن في شركة بصمة نؤمن أن كل علامة تجارية تستحق أن تترك أثراً لا ينسى. نقدم حلولاً إبداعية في التصميم والتسويق الرقمي.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-10 py-7 text-xl rounded-full shadow-xl shadow-accent/20">
          اطلب تصميمك الآن
        </Button>
      </motion.div>
    </div>
  </section>
);

const Portfolio = ({ 
  items, 
  onDelete, 
  onEdit,
  user
}: { 
  items: PortfolioItem[], 
  onDelete: (id: string) => void,
  onEdit: (item: PortfolioItem) => void,
  user: any
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const isAdmin = user?.email === 'saberkhaled291@gmail.com';

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-heading mb-4 text-primary">أعمالنا الإبداعية</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <Button 
            variant="secondary" 
            size="icon" 
            className="absolute -right-6 top-[40%] -translate-y-1/2 z-30 rounded-full shadow-2xl bg-white hover:bg-accent hover:text-white border border-border w-12 h-12 transition-all active:scale-95"
            onClick={() => scroll('right')}
          >
            <ChevronRight size={28} />
          </Button>
          
          <Button 
            variant="secondary" 
            size="icon" 
            className="absolute -left-6 top-[40%] -translate-y-1/2 z-30 rounded-full shadow-2xl bg-white hover:bg-accent hover:text-white border border-border w-12 h-12 transition-all active:scale-95"
            onClick={() => scroll('left')}
          >
            <ChevronLeft size={28} />
          </Button>

          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-10 px-4 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {items.map((item) => (
              <motion.div 
                key={item.id}
                className="flex-none w-[280px] md:w-[320px] snap-start group bg-[#F3F4F6] rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-default"
              >
                <div className="relative aspect-square overflow-hidden rounded-t-[2rem]">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="rounded-full bg-white/90 hover:bg-accent hover:text-white shadow-lg"
                      onClick={() => setSelectedImage(item.imageUrl)}
                    >
                      <Eye size={20} />
                    </Button>
                    {isAdmin && (
                      <>
                        <Button 
                          size="icon" 
                          variant="secondary" 
                          className="rounded-full bg-white/90 hover:bg-blue-500 hover:text-white shadow-lg"
                          onClick={() => onEdit(item)}
                        >
                          <Edit size={20} />
                        </Button>
                        <Button 
                          size="icon" 
                          variant="secondary" 
                          className="rounded-full bg-white/90 hover:bg-red-500 hover:text-white shadow-lg"
                          onClick={() => onDelete(item.id)}
                        >
                          <Trash2 size={20} />
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-primary mb-1 group-hover:text-accent transition-colors">{item.title}</h3>
                  <p className="text-sm text-gray-500 font-medium">{item.category}</p>
                </div>
              </motion.div>
            ))}
            
            {isAdmin && (
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="flex-none w-[280px] md:w-[320px] snap-start border-2 border-dashed border-gray-300 rounded-[2rem] flex flex-col items-center justify-center text-gray-400 hover:border-accent hover:text-accent transition-all cursor-pointer bg-gray-50/50"
                onClick={() => window.location.href = '/admin'}
              >
                <Plus size={48} className="mb-2" />
                <p className="font-bold">إضافة عمل جديد</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-fit p-0 overflow-visible bg-transparent border-none shadow-none flex items-center justify-center">
          {selectedImage && (
            <div className="relative flex items-center justify-center">
              <img 
                src={selectedImage} 
                alt="Preview" 
                className="max-w-[95vw] max-h-[95vh] object-contain rounded-xl shadow-2xl border-4 border-white/10" 
                referrerPolicy="no-referrer"
              />
              <Button 
                variant="destructive" 
                size="icon" 
                className="absolute -top-3 -right-3 rounded-full shadow-xl z-50 w-8 h-8"
                onClick={() => setSelectedImage(null)}
              >
                <X size={18} />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

const Services = ({ services }: { services: Service[] }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout size={32} />;
      case 'Palette': return <Palette size={32} />;
      case 'Megaphone': return <Megaphone size={32} />;
      case 'Users': return <Users size={32} />;
      default: return <Layout size={32} />;
    }
  };

  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-heading mb-4 text-primary">خدماتنا</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="border-none shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden group">
              <div className="h-2 bg-accent w-0 group-hover:w-full transition-all duration-500" />
              <CardHeader className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-300">
                  {getIcon(service.icon)}
                </div>
                <CardTitle className="text-xl font-bold text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                <p>{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialMedia = ({ posts }: { posts: SocialPost[] }) => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold font-heading mb-4 text-primary">تابعنا على السوشيال ميديا</h2>
        <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
        {posts.map((post) => (
          <div key={post.id} className="aspect-[3/4] rounded-lg overflow-hidden border-2 border-accent/10 hover:border-accent transition-colors duration-300">
            <img 
              src={post.imageUrl} 
              alt="Social Post" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = ({ testimonials }: { testimonials: Testimonial[] }) => (
  <section className="py-20 bg-primary text-white overflow-hidden relative">
    <div className="container mx-auto px-4 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold font-heading mb-4">قالوا عن بصمة</h2>
        <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <motion.div
            key={t.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 relative"
          >
            <Quote className="absolute top-6 left-6 text-accent/30" size={40} />
            <div className="flex items-center gap-4 mb-6">
              <img 
                src={t.avatarUrl} 
                alt={t.name} 
                className="w-14 h-14 rounded-full border-2 border-accent"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-lg">{t.name}</h4>
                <p className="text-accent text-sm">{t.role}</p>
              </div>
            </div>
            <p className="text-gray-300 italic leading-relaxed">"{t.content}"</p>
            <div className="flex gap-1 mt-6 text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ContactPage = () => (
  <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold font-heading text-white mb-6">تواصل معنا</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتك ومساعدتك في بدء رحلة إبداعية جديدة لعلامتك التجارية.
          </p>
          <div className="w-24 h-1.5 bg-accent mx-auto mt-8 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <motion.div 
              whileHover={{ x: -10 }}
              className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 flex items-center gap-6 group"
            >
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                <Phone size={32} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-accent font-bold mb-1">اتصل بنا مباشرة</p>
                <p className="text-2xl font-bold text-white tracking-wider">+966 50 000 0000</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ x: -10 }}
              className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 flex items-center gap-6 group"
            >
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                <Instagram size={32} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-accent font-bold mb-1">تابعنا على إنستقرام</p>
                <p className="text-2xl font-bold text-white tracking-wider">@basma_design</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ x: -10 }}
              className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 flex items-center gap-6 group"
            >
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                <MessageSquare size={32} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-accent font-bold mb-1">واتساب</p>
                <p className="text-2xl font-bold text-white tracking-wider">تواصل فوري</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-white p-10 rounded-[2.5rem] shadow-2xl border-none">
              <CardHeader className="p-0 mb-8">
                <CardTitle className="text-3xl font-bold text-primary mb-2">أرسل لنا رسالة</CardTitle>
                <CardDescription className="text-lg">سوف نقوم بالرد عليك في أقرب وقت ممكن.</CardDescription>
              </CardHeader>
              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-lg font-bold">الاسم بالكامل</Label>
                  <Input id="name" placeholder="أدخل اسمك هنا" className="bg-gray-50 border-gray-200 py-6 text-lg rounded-xl focus:ring-accent" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-lg font-bold">رقم الهاتف</Label>
                  <Input id="phone" placeholder="05xxxxxxxx" className="bg-gray-50 border-gray-200 py-6 text-lg rounded-xl focus:ring-accent" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-lg font-bold">تفاصيل المشروع</Label>
                  <Textarea id="message" placeholder="اشرح لنا فكرتك أو مشروعك..." className="bg-gray-50 border-gray-200 min-h-[150px] text-lg rounded-xl focus:ring-accent" />
                </div>
                <Button className="w-full bg-accent hover:bg-accent/90 text-white py-8 text-xl rounded-2xl shadow-xl shadow-accent/20 transition-all hover:scale-[1.02]">
                  إرسال الطلب الآن
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-primary text-white py-10 border-t border-white/10">
    <div className="container mx-auto px-4 text-center">
      <p className="text-gray-400">جميع الحقوق محفوظة © {new Date().getFullYear()} شركة بصمة للدعاية والإعلان</p>
    </div>
  </footer>
);

// Admin Panel Components
const AdminPanel = ({ 
  portfolio, 
  onAddPortfolio,
  onDeletePortfolio,
  services, 
  testimonials,
  onAddTestimonial,
  onDeleteTestimonial,
  onExport,
  user
}: { 
  portfolio: PortfolioItem[], 
  onAddPortfolio: (item: PortfolioItem) => void,
  onDeletePortfolio: (id: string) => void,
  services: Service[], 
  testimonials: Testimonial[],
  onAddTestimonial: (t: Testimonial) => void,
  onDeleteTestimonial: (id: string) => void,
  onExport: () => void,
  user: any
}) => {
  const navigate = useNavigate();
  const [newItem, setNewItem] = useState({ title: '', category: '', imageUrl: '' });
  const [newTestimonial, setNewTestimonial] = useState({ name: '', role: '', content: '' });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [showCodeDialog, setShowCodeDialog] = useState(false);

  const handleManualSave = async () => {
    setSaveStatus('saving');
    
    // 1. Sync to Firebase
    // This is already handled by the state update functions in App.tsx, 
    // but we can trigger a manual sync if needed.
    
    // 2. Sync to local source code (data.json)
    try {
      const response = await fetch('/api/save-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ portfolio, services, testimonials })
      });
      
      if (response.ok) {
        setSaveStatus('saved');
      } else {
        setSaveStatus('idle');
        alert('فشل الحفظ في الكود المصدري.');
      }
    } catch (error) {
      console.error("Error saving to source code:", error);
      setSaveStatus('idle');
    }
    
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const generatedCode = `
// انسخ هذا الكود وأرسله للمبرمج (AI) لتحديث الموقع بشكل دائم
const initialPortfolio = ${JSON.stringify(portfolio, null, 2)};
const initialServices = ${JSON.stringify(services, null, 2)};
const initialTestimonials = ${JSON.stringify(testimonials, null, 2)};
  `;

  const handleAddPortfolioLocal = () => {
    if (newItem.title && newItem.category) {
      const item: PortfolioItem = {
        id: Date.now().toString(),
        title: newItem.title,
        category: newItem.category,
        imageUrl: newItem.imageUrl || `https://picsum.photos/seed/${Date.now()}/500/500`
      };
      onAddPortfolio(item);
      setNewItem({ title: '', category: '', imageUrl: '' });
    }
  };

  const handleAddTestimonialLocal = () => {
    if (newTestimonial.name && newTestimonial.content) {
      const item: Testimonial = {
        id: Date.now().toString(),
        name: newTestimonial.name,
        role: newTestimonial.role,
        content: newTestimonial.content,
        avatarUrl: `https://i.pravatar.cc/150?u=${Date.now()}`
      };
      onAddTestimonial(item);
      setNewTestimonial({ name: '', role: '', content: '' });
    }
  };

  return (
    <div className="min-h-screen bg-muted pt-24 pb-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-heading text-primary">لوحة التحكم</h1>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="border-red-500 text-red-600 hover:bg-red-50"
              onClick={() => signOut(auth)}
            >
              تسجيل الخروج
            </Button>
            <Button 
              variant="outline" 
              className="border-purple-500 text-purple-600 hover:bg-purple-50"
              onClick={() => setShowCodeDialog(true)}
            >
              <Code className="ml-2" size={18} />
              حفظ الكود
            </Button>
            <Button 
              variant="outline" 
              className="border-green-500 text-green-600 hover:bg-green-50"
              onClick={handleManualSave}
            >
              <Save className="ml-2" size={18} />
              {saveStatus === 'saving' ? 'جاري الحفظ...' : saveStatus === 'saved' ? 'تم الحفظ في الكود!' : 'حفظ دائم في الكود'}
            </Button>
            <Button 
              variant="outline" 
              className="border-blue-500 text-blue-600 hover:bg-blue-50"
              onClick={onExport}
            >
              <Download className="ml-2" size={18} /> تصدير البيانات
            </Button>
            <Button variant="outline" onClick={() => navigate('/')}>العودة للموقع</Button>
          </div>
        </div>

        <Tabs defaultValue="portfolio" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-white p-1 rounded-xl shadow-sm">
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">إدارة الأعمال</TabsTrigger>
            <TabsTrigger value="testimonials" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">آراء العملاء</TabsTrigger>
            <TabsTrigger value="services" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg">إدارة الخدمات</TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-1 h-fit">
                <CardHeader>
                  <CardTitle>إضافة عمل جديد</CardTitle>
                  <CardDescription>أضف تفاصيل العمل الجديد ليظهر في المعرض</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>عنوان العمل</Label>
                    <Input value={newItem.title} onChange={(e) => setNewItem({...newItem, title: e.target.value})} placeholder="مثلاً: تصميم شعار شركة" />
                  </div>
                  <div className="space-y-2">
                    <Label>التصنيف</Label>
                    <Input value={newItem.category} onChange={(e) => setNewItem({...newItem, category: e.target.value})} placeholder="مثلاً: شعارات" />
                  </div>
                  <div className="space-y-2">
                    <Label>الصورة</Label>
                    <div className="flex flex-col gap-3">
                      {newItem.imageUrl && (
                        <img src={newItem.imageUrl} alt="Preview" className="w-full h-32 object-cover rounded-lg border" />
                      )}
                      <div className="flex gap-2">
                        <Input 
                          type="file" 
                          accept="image/*"
                          className="hidden" 
                          id="new-image-upload"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = URL.createObjectURL(file);
                              setNewItem({...newItem, imageUrl: url});
                            }
                          }}
                        />
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => document.getElementById('new-image-upload')?.click()}
                        >
                          <Upload className="ml-2" size={16} /> اختر صورة من الجهاز
                        </Button>
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-white px-2 text-muted-foreground">أو أدخل رابطاً</span>
                        </div>
                      </div>
                      <Input value={newItem.imageUrl} onChange={(e) => setNewItem({...newItem, imageUrl: e.target.value})} placeholder="https://..." />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-accent" onClick={handleAddPortfolioLocal}>
                    <Plus className="ml-2" size={18} /> إضافة العمل
                  </Button>
                </CardFooter>
              </Card>

              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>الأعمال الحالية</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[500px] pr-4">
                      <div className="space-y-4">
                        {portfolio.map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-4 bg-muted rounded-xl border border-border">
                            <div className="flex items-center gap-4">
                              <img src={item.imageUrl} alt={item.title} className="w-16 h-16 rounded-lg object-cover" referrerPolicy="no-referrer" />
                              <div>
                                <h4 className="font-bold">{item.title}</h4>
                                <p className="text-sm text-muted-foreground">{item.category}</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => onDeletePortfolio(item.id)}>
                                <Trash2 size={18} />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="testimonials">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-1 h-fit">
                <CardHeader>
                  <CardTitle>إضافة رأي عميل</CardTitle>
                  <CardDescription>أضف رأي عميل جديد ليظهر في الموقع</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>اسم العميل</Label>
                    <Input value={newTestimonial.name} onChange={(e) => setNewTestimonial({...newTestimonial, name: e.target.value})} placeholder="مثلاً: أحمد العتيبي" />
                  </div>
                  <div className="space-y-2">
                    <Label>المنصب</Label>
                    <Input value={newTestimonial.role} onChange={(e) => setNewTestimonial({...newTestimonial, role: e.target.value})} placeholder="مثلاً: مدير تسويق" />
                  </div>
                  <div className="space-y-2">
                    <Label>الرأي</Label>
                    <Textarea value={newTestimonial.content} onChange={(e) => setNewTestimonial({...newTestimonial, content: e.target.value})} placeholder="اكتب رأي العميل هنا..." />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-accent" onClick={handleAddTestimonialLocal}>
                    <Plus className="ml-2" size={18} /> إضافة الرأي
                  </Button>
                </CardFooter>
              </Card>

              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>آراء العملاء الحالية</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[500px] pr-4">
                      <div className="space-y-4">
                        {testimonials.map((t) => (
                          <div key={t.id} className="flex items-center justify-between p-4 bg-muted rounded-xl border border-border">
                            <div className="flex items-center gap-4">
                              <img src={t.avatarUrl} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                              <div>
                                <h4 className="font-bold">{t.name}</h4>
                                <p className="text-sm text-muted-foreground">{t.role}</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => onDeleteTestimonial(t.id)}>
                                <Trash2 size={18} />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="services">
            <Card>
              <CardHeader>
                <CardTitle>إدارة الخدمات</CardTitle>
                <CardDescription>تعديل الخدمات المقدمة في الموقع</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {services.map((service) => (
                    <Card key={service.id} className="bg-muted/50 border-dashed">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-lg font-bold">{service.title}</CardTitle>
                        <Edit size={18} className="text-muted-foreground cursor-pointer" />
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Code Generation Dialog */}
      <Dialog open={showCodeDialog} onOpenChange={setShowCodeDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>كود البيانات المحدث</DialogTitle>
            <DialogDescription>
              انسخ هذا الكود وأرسله لي (الذكاء الاصطناعي) في المحادثة لأقوم بتحديث الموقع لك بشكل دائم في الكود المصدري.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <ScrollArea className="h-[300px] w-full rounded-md border p-4 bg-slate-950 text-slate-50 font-mono text-sm dir-ltr">
              <pre>{generatedCode}</pre>
            </ScrollArea>
          </div>
          <DialogFooter className="mt-6">
            <Button 
              className="bg-accent"
              onClick={() => {
                navigator.clipboard.writeText(generatedCode);
                alert('تم نسخ الكود بنجاح! أرسله لي الآن في المحادثة.');
                setShowCodeDialog(false);
              }}
            >
              نسخ الكود وإغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Main App
export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(initialPortfolio);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [socialPosts] = useState<SocialPost[]>(initialSocialPosts);
  const [user, setUser] = useState<any>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Firebase Real-time Sync
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'data'), (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (data.portfolio) setPortfolio(data.portfolio);
        if (data.services) setServices(data.services);
        if (data.testimonials) setTestimonials(data.testimonials);
      } else {
        // Initialize Firebase with default data if empty
        setDoc(doc(db, 'settings', 'data'), {
          portfolio: initialPortfolio,
          services: initialServices,
          testimonials: initialTestimonials
        }).catch(console.error);
      }
    });
    return () => unsubscribe();
  }, []);

  // Update Firebase when state changes (only if admin)
  const syncToFirebase = async (newPortfolio?: PortfolioItem[], newServices?: Service[], newTestimonials?: Testimonial[]) => {
    if (user?.email === 'saberkhaled291@gmail.com') {
      try {
        await setDoc(doc(db, 'settings', 'data'), {
          portfolio: newPortfolio || portfolio,
          services: newServices || services,
          testimonials: newTestimonials || testimonials
        }, { merge: true });
      } catch (error) {
        console.error("Error syncing to Firebase:", error);
      }
    }
  };

  const handleDeletePortfolio = (id: string) => {
    const updated = portfolio.filter(p => p.id !== id);
    setPortfolio(updated);
    syncToFirebase(updated);
  };

  const handleUpdatePortfolio = (updatedItem: PortfolioItem) => {
    const updated = portfolio.map(p => p.id === updatedItem.id ? updatedItem : p);
    setPortfolio(updated);
    syncToFirebase(updated);
    setEditingItem(null);
  };

  const handleAddPortfolio = (item: PortfolioItem) => {
    const updated = [...portfolio, item];
    setPortfolio(updated);
    syncToFirebase(updated);
  };

  const handleAddTestimonial = (testimonial: Testimonial) => {
    const updated = [...testimonials, testimonial];
    setTestimonials(updated);
    syncToFirebase(undefined, undefined, updated);
  };

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonials(updated);
    syncToFirebase(undefined, undefined, updated);
  };

  const handleExportData = () => {
    const data = {
      portfolio,
      services,
      testimonials,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `basma_backup_${new Date().toLocaleDateString()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Router>
      <div className="min-h-screen font-sans selection:bg-accent selection:text-white text-right" dir="rtl">
        <Navbar user={user} />
        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Portfolio 
                items={portfolio} 
                onDelete={handleDeletePortfolio}
                onEdit={(item) => setEditingItem(item)}
                user={user}
              />
              <Services services={services} />
              <Testimonials testimonials={testimonials} />
              <SocialMedia posts={socialPosts} />
              <Footer />

              {/* Edit Dialog */}
              <Dialog open={!!editingItem} onOpenChange={() => setEditingItem(null)}>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>تعديل العمل</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="title">العنوان</Label>
                      <Input 
                        id="title" 
                        value={editingItem?.title || ''} 
                        onChange={(e) => setEditingItem(prev => prev ? {...prev, title: e.target.value} : null)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="category">التصنيف</Label>
                      <Input 
                        id="category" 
                        value={editingItem?.category || ''} 
                        onChange={(e) => setEditingItem(prev => prev ? {...prev, category: e.target.value} : null)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>تغيير الصورة</Label>
                      <div className="flex flex-col gap-3">
                        {editingItem?.imageUrl && (
                          <img src={editingItem.imageUrl} alt="Preview" className="w-full h-32 object-cover rounded-lg border" />
                        )}
                        <div className="flex gap-2">
                          <Input 
                            type="file" 
                            accept="image/*"
                            className="hidden" 
                            id="edit-image-upload"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = URL.createObjectURL(file);
                                setEditingItem(prev => prev ? {...prev, imageUrl: url} : null);
                              }
                            }}
                          />
                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={() => document.getElementById('edit-image-upload')?.click()}
                          >
                            <Upload className="ml-2" size={16} /> اختر صورة من الجهاز
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={() => editingItem && handleUpdatePortfolio(editingItem)}>حفظ التعديلات</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </main>
          } />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={
            user ? (
              user.email === 'saberkhaled291@gmail.com' ? (
                <AdminPanel 
                  portfolio={portfolio} 
                  onAddPortfolio={handleAddPortfolio}
                  onDeletePortfolio={handleDeletePortfolio}
                  services={services} 
                  testimonials={testimonials}
                  onAddTestimonial={handleAddTestimonial}
                  onDeleteTestimonial={handleDeleteTestimonial}
                  onExport={handleExportData}
                  user={user}
                />
              ) : (
                <div className="min-h-screen flex flex-col items-center justify-center bg-primary p-4">
                  <Card className="max-w-md w-full p-8 text-center">
                    <h2 className="text-2xl font-bold mb-6 text-red-500">وصول غير مصرح</h2>
                    <p className="text-gray-600 mb-8">عذراً، هذا الحساب لا يملك صلاحيات الوصول للوحة التحكم.</p>
                    <Button 
                      variant="outline"
                      className="w-full mb-4"
                      onClick={() => signOut(auth)}
                    >
                      تسجيل الخروج
                    </Button>
                    <Link to="/" className="text-accent hover:underline">العودة للرئيسية</Link>
                  </Card>
                </div>
              )
            ) : (
              <div className="min-h-screen flex flex-col items-center justify-center bg-primary p-4">
                <Card className="max-w-md w-full p-8 text-center">
                  <h2 className="text-2xl font-bold mb-6">تسجيل دخول الإدارة</h2>
                  <p className="text-gray-600 mb-8">يرجى تسجيل الدخول باستخدام حسابك المعتمد للوصول للوحة التحكم.</p>
                  <Button 
                    className="w-full bg-accent hover:bg-accent/90 text-white py-6 text-lg"
                    onClick={() => signInWithPopup(auth, googleProvider)}
                  >
                    تسجيل الدخول عبر جوجل
                  </Button>
                </Card>
              </div>
            )
          } />
        </Routes>
      </div>
    </Router>
  );
}
