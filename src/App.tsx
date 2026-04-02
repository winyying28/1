import { motion } from 'motion/react';
import { 
  ChevronDown, 
  Building2, 
  Target, 
  Smartphone, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  TrendingUp, 
  Zap, 
  ShieldCheck, 
  DollarSign 
} from 'lucide-react';

const SectionHeader = ({ title, subtitle, number, dark = false }: { title: string, subtitle: string, number: string, dark?: boolean }) => (
  <div className="flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-8 mb-16">
    <div className={`text-6xl md:text-8xl font-black opacity-10 ${dark ? 'text-white' : 'text-blue-900'} leading-none`}>
      {number}
    </div>
    <div className="text-center md:text-left">
      <h2 className={`text-3xl md:text-4xl font-bold mb-3 ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
      <p className={`text-lg ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{subtitle}</p>
    </div>
  </div>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white overflow-hidden">
    <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
    <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-blue-200 font-medium tracking-widest mb-6 text-sm md:text-base uppercase border-b border-blue-400/30 inline-block pb-2">
          脱口派英语云连锁招商方案
        </h2>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          云连锁 <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">千城万店AI风口</span><br/>
          创业新机遇
        </h1>
        <p className="text-xl md:text-2xl text-blue-100 mb-10 font-light max-w-2xl mx-auto">
          专注英语提分提能提自信的AI训练平台
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ChevronDown size={32} className="text-white/70" />
      </motion.div>
    </div>
  </section>
);

const CompanyProfile = () => {
  const history = [
    { title: "公司历史", desc: "2017年注册成立，致力于英语教育行业。", icon: <Building2 /> },
    { title: "教学体系", desc: "拥有独到的教学体系，确保学员快速进步。", icon: <BookOpen /> },
    { title: "学员成果", desc: "帮助超过三万名学员，在短时间内取得显著成绩。", icon: <Award /> },
    { title: "教学理念", desc: "专注提升学员的英语分数、能力和自信心。", icon: <Target /> },
    { title: "技术支持", desc: "结合AI技术，提供智能化学习体验。", icon: <Smartphone /> },
    { title: "市场认可", desc: "在英语教育领域赢得了良好的口碑和广泛认可。", icon: <CheckCircle2 /> },
    { title: "未来发展", desc: "持续创新，致力于成为行业标杆，推动教育进步。", icon: <TrendingUp /> },
  ];

  const advantages = [
    { title: "秒效果", desc: "采用英语底层逻辑教学法，使学员能够迅速理解并应用，实现秒懂秒会，提高学习效率。", icon: <Zap className="text-yellow-500" size={32}/> },
    { title: "护城河", desc: "拥有国家发明专利技术，确保教学方法的独特性和不可复制性，保持市场竞争力。", icon: <ShieldCheck className="text-blue-500" size={32}/> },
    { title: "有复利", desc: "学员续费率高达80%以上，转介绍率达到50%以上，形成稳定的客户增长循环。", icon: <TrendingUp className="text-green-500" size={32}/> },
  ];

  return (
    <section className="py-20 bg-slate-50 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="公司产品" subtitle="2017年注册成立，迄今已帮助30000+学员" number="01" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {history.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-slate-800">秒效果、护城河、有复利</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advantages.map((adv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 relative overflow-hidden group hover:-translate-y-1 transition-transform"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
              <div className="mb-6">{adv.icon}</div>
              <h4 className="text-2xl font-bold text-slate-800 mb-4">{adv.title}</h4>
              <p className="text-slate-600 leading-relaxed">{adv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LightModel = () => {
  const steps = [
    { title: "灵活经营场地", desc: "只需租赁50平方米的写字楼空间，灵活选择位置，降低运营成本。" },
    { title: "简便公司注册", desc: "简单快捷的注册流程，成立属于自己的“教育科技有限公司”。" },
    { title: "低门槛启动", desc: "极低的初始投入，降低创业风险，让更多人可以轻松加入。" },
    { title: "灵活运营管理", desc: "自主管理运营，总部提供全方位支持，轻松上手无压力。" },
    { title: "个性化发展策略", desc: "根据市场动态调整策略，确保公司稳步增长，实现个人创业梦想。" },
  ];

  return (
    <section className="py-20 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="极轻模式" subtitle="一人一公司，极轻投入，开启创业之路" number="02" />
        
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 md:-translate-x-1/2"></div>
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full pl-16 md:pl-0">
                  <div className={`bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <h3 className="text-xl font-bold text-blue-600 mb-3">{step.title}</h3>
                    <p className="text-slate-600">{step.desc}</p>
                  </div>
                </div>
                <div className="absolute left-0 md:relative md:left-auto w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl z-10 shadow-lg shrink-0 border-4 border-white">
                  0{idx + 1}
                </div>
                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const HQOperations = () => {
  return (
    <section className="py-20 bg-slate-900 text-white px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="总部运营" subtitle="总部全面运营支持，让创业更简单" number="03" dark />
        
        <div className="bg-slate-800 rounded-3xl p-8 md:p-12 border border-slate-700 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-12">
            
            <div className="flex-1 space-y-8">
              <h3 className="text-2xl font-bold text-blue-400 border-b border-slate-700 pb-4">总部动作</h3>
              
              <div className="space-y-6">
                <div className="bg-slate-700/50 p-6 rounded-2xl border border-slate-600/50">
                  <h4 className="text-lg font-semibold mb-4 flex items-center gap-2"><Smartphone className="text-pink-400"/> 新媒体矩阵 <span className="text-sm font-normal text-slate-400 ml-auto">曝光</span></h4>
                  <div className="flex flex-wrap gap-2">
                    {['抖音', '小红书', '快手', '视频号', '本地生活'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-600 rounded-full text-sm">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-700/50 p-6 rounded-2xl border border-slate-600/50">
                  <h4 className="text-lg font-semibold mb-4 flex items-center gap-2"><Target className="text-green-400"/> 商品赋能 <span className="text-sm font-normal text-slate-400 ml-auto">引流</span></h4>
                  <div className="flex flex-wrap gap-2">
                    {['引流体验课', '周期性活动'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-600 rounded-full text-sm">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-700/50 p-6 rounded-2xl border border-slate-600/50">
                  <h4 className="text-lg font-semibold mb-4 flex items-center gap-2"><DollarSign className="text-yellow-400"/> 转化成交 <span className="text-sm font-normal text-slate-400 ml-auto">变现</span></h4>
                  <div className="flex flex-wrap gap-2">
                    {['正式课报名缴费', '续费', '转介绍'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-600 rounded-full text-sm">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-8">
              <h3 className="text-2xl font-bold text-purple-400 border-b border-slate-700 pb-4">合伙人职责</h3>
              
              <div className="space-y-6">
                <motion.div whileHover={{ scale: 1.02 }} className="bg-gradient-to-r from-purple-900/40 to-slate-800 p-6 rounded-2xl border border-purple-500/30">
                  <h4 className="text-lg font-semibold mb-2 text-purple-200">体验课线下核销</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">总部线上交付，合伙人负责线下核销与服务跟进，打造完美闭环。</p>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} className="bg-gradient-to-r from-blue-900/40 to-slate-800 p-6 rounded-2xl border border-blue-500/30">
                  <h4 className="text-lg font-semibold mb-2 text-blue-200">消费者信任背书</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">建立本地化信任，提供真实可靠的教学环境与服务，提升品牌美誉度。</p>
                </motion.div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const ProfitShare = () => {
  return (
    <section className="py-20 bg-blue-50 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="您来分润" subtitle="多元化收益模式，共享财富盛宴" number="04" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100 flex flex-col"
          >
            <div className="bg-blue-600 text-white p-6 text-center">
              <h3 className="text-3xl font-bold tracking-wide">精英合伙人</h3>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="mb-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold shrink-0">投资</span>
                  <span className="text-xl font-bold text-slate-800">9990元/年 <span className="text-sm font-normal text-slate-500">(技术服务费)</span></span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-semibold shrink-0">权益</span>
                  <span className="text-lg text-slate-700 font-medium">不限学生、不限课时</span>
                </div>
              </div>
              
              <div className="space-y-6 mb-8 flex-1">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-bold">1</div>
                  <p className="text-slate-700 pt-1">C端招生课时收益 <strong className="text-blue-600 text-xl">50元/节</strong>。</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 font-bold">2</div>
                  <div>
                    <p className="text-slate-700 pt-1">B端推精英合伙人，奖 <strong className="text-blue-600 text-xl">5000元/位</strong></p>
                    <p className="text-slate-500 text-sm mt-2 bg-slate-50 p-3 rounded-lg">享受该合伙人C端学员课耗10元/节。</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto bg-slate-50 p-5 rounded-xl text-center border border-slate-200">
                <span className="text-slate-500 font-medium">保障承诺：</span>
                <strong className="text-2xl text-slate-800 ml-2">60天/可退</strong>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-yellow-200 flex flex-col relative"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-yellow-100 to-transparent -z-10"></div>
            <div className="bg-gradient-to-r from-yellow-500 to-yellow-400 text-white p-6 text-center">
              <h3 className="text-3xl font-bold tracking-wide">一人一公司</h3>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="mb-6 pb-6 border-b border-slate-100">
                <h4 className="text-lg font-bold text-slate-800 mb-2">收益分析模型</h4>
                <p className="text-slate-500 text-sm bg-yellow-50 inline-block px-3 py-1 rounded-md text-yellow-800">(假设：招生100人，推荐10位精英合伙人)</p>
              </div>
              
              <div className="space-y-6 mb-8 flex-1">
                <div>
                  <h5 className="font-bold text-slate-800 mb-3 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> C端收益</h5>
                  <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                    <div className="text-slate-500 mb-1 font-sans">招生收益: 50元/节</div>
                    50元/节 × 100节/人 × 100人 = <strong className="text-yellow-600 text-xl">50万元</strong>
                  </div>
                </div>
                
                <div>
                  <h5 className="font-bold text-slate-800 mb-3 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> B端收益</h5>
                  <div className="space-y-3">
                    <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                      <div className="text-slate-500 mb-1 font-sans">推荐收益:</div>
                      5000元/位/年 × 10人 = <strong className="text-yellow-600 text-xl">5万/年</strong>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                      <div className="text-slate-500 mb-1 font-sans">课耗收益:</div>
                      10元/节 × 10000节/人 × 10人 = <strong className="text-yellow-600 text-xl">100万/年</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl text-center border border-yellow-200">
                <span className="text-yellow-800 font-medium block mb-2">预计年收益</span>
                <strong className="text-5xl text-yellow-600 font-black tracking-tight">155万<span className="text-2xl font-bold">/年</span></strong>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const RealCases = () => {
  const cases = [
    {
      name: "上海崇明区小鱼儿艺术陈老师",
      time: "一周",
      traffic: "47名",
      conversion: "23名",
      price: "10000元",
      profit: "10万余",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "山东威海李老师",
      time: "一月",
      traffic: "82名",
      conversion: "43名",
      price: "10000元",
      profit: "20万余",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "江西上饶徐老师",
      time: "两个月",
      traffic: "171名",
      conversion: "82名",
      price: "10000元",
      profit: "40万余",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-20 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="真实案例" subtitle="见证成功，携手共赢" number="05" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((c, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden group hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              <div className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors z-10 duration-300"></div>
                <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">{c.name}</h3>
                <p className="text-slate-600 leading-relaxed mb-6 flex-1">
                  加盟脱口派仅<strong className="text-blue-600 font-bold mx-1">{c.time}</strong>，总部赋能引流<strong className="text-slate-800">{c.traffic}</strong>学员，转化<strong className="text-slate-800">{c.conversion}</strong>，客单均价<strong className="text-slate-800">{c.price}</strong>。
                </p>
                <div className="bg-red-50 text-red-600 p-5 rounded-2xl text-center border border-red-100">
                  <span className="text-sm font-medium text-red-500">分润收益</span>
                  <div className="text-4xl font-black mt-1">{c.profit}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-blue-900 text-white py-24 text-center px-6 relative overflow-hidden">
    <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
    <div className="relative z-10 max-w-3xl mx-auto">
      <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">携手共赢 未来已来</h2>
      <p className="text-xl md:text-2xl text-blue-200 mb-12 font-light">脱口派英语云连锁，期待您的加入</p>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-yellow-950 font-bold text-xl px-12 py-5 rounded-full shadow-xl hover:shadow-2xl transition-all"
      >
        立即咨询加盟
      </motion.button>
      <p className="mt-20 text-blue-400/50 text-sm tracking-widest uppercase">感谢观看</p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans antialiased text-slate-900 bg-slate-50 selection:bg-blue-200 selection:text-blue-900">
      <Hero />
      <CompanyProfile />
      <LightModel />
      <HQOperations />
      <ProfitShare />
      <RealCases />
      <Footer />
    </div>
  );
}
