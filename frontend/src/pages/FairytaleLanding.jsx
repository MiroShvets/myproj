import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';

const FairytaleLanding = () => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.3]);

  useEffect(() => {
    // Create audio element with free background music
    const audio = new Audio('https://www.bensound.com/bensound-music/bensound-sunny.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    setAudioElement(audio);

    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioElement) {
      if (isMusicPlaying) {
        audioElement.pause();
      } else {
        audioElement.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-50 min-h-screen">
      {/* Company Info Header */}
      <section className="bg-gradient-to-r from-purple-900 via-indigo-800 to-purple-800 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between flex-wrap gap-6">
          <div className="flex items-center gap-6">
            <img 
              src="https://cfg.com.ua/content/announces/ukrlogo_s1_t35_i58.svg" 
              alt="CFG Logo" 
              className="h-16 w-auto"
            />
            <div className="border-l-2 border-purple-400 pl-6">
              <h2 className="text-2xl font-bold mb-2">Казка про Велику Іскру</h2>
              <p className="text-purple-200 text-sm max-w-2xl">
                Проєкт створено компанією <a href="https://cfg.com.ua/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors">Continental Farmers Group</a> — 
                одним із найбільших сільськогосподарських холдингів України, який обробляє понад 195 000 га в 5 областях Західної України.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Music Control */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="fixed top-6 right-6 z-50"
      >
        <Button
          onClick={toggleMusic}
          className="rounded-full w-14 h-14 bg-white/90 backdrop-blur-md shadow-lg hover:bg-white hover:scale-110 transition-all border-2 border-amber-200"
          variant="ghost"
        >
          {isMusicPlaying ? (
            <Volume2 className="w-6 h-6 text-amber-600" />
          ) : (
            <VolumeX className="w-6 h-6 text-amber-500" />
          )}
        </Button>
      </motion.div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with blur */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/fairytale/page_2.jpg')",
              filter: 'blur(8px) brightness(0.7)',
              transform: 'scale(1.1)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-amber-900/60 via-yellow-800/40 to-orange-900/60" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-600 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              Велика Іскра
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-2xl md:text-3xl text-amber-900 mb-8 font-light"
            >
              Казка про маленьку дівчинку і велику мрію
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Button
              onClick={scrollToContent}
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-amber-500/50 transition-all hover:scale-105"
            >
              Почати читати
              <ChevronDown className="ml-2 w-5 h-5 animate-bounce" />
            </Button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-amber-600 opacity-60" />
        </motion.div>
      </section>

      {/* Story Sections */}
      <StorySection
        pageNumber={1}
        title="Незвичайна подорож"
        text={[
          "Суботній ранок для Мілі виявився не зовсім таким, як вона уявляла. Дівчинка була певна: сьогодні вона з батьками поїде до парку розваг — гірки, батути, морозимо й сміх. Та плани змінилися.",
          "Батьки Мілі працювали у великій аграрній Компанії: тато — агрономом — він знав усе про рослини й поля, а мама — лаборанткою у мікробіологічній лабораторії, де досліджувала зерно.",
          "Дівчинка пишалася батьками, але іноді їй здавалося, що їхня робота надто доросла і нудна. І от у Компанії вирішили організувати пізнавальну екскурсію, щоб кожна сім'я мала можливість більше дізнатися про сучасне сільське господарство.",
          "— Ну що цікавого може бути в сільському господарстві? Це нууудно... — бурмотіла невдоволена Міля.",
          "— Доню, я впевнена, що ти дізнаєшся багато цікавого сьогодні й, можливо, зміниш свою думку, — відповідала мама."
        ]}
        imagePosition="right"
      />

      <StorySection
        pageNumber={2}
        title="Знайомство з Насінинкою"
        text={[
          "Автомобіль котився дорогою, а Міля дивилася у вікно. Їй кортіло уявляти кольорові гойдалки, але навкруги були лише поля. Раптом мотор загуркотів і стих. Тато зупинився.",
          "— От бачите, навіть машина не хоче їхати, — пробуркотіла Міля і вийшла з авто. Поруч було поле з пшеницею, тож дівчинка пішла туди поки батьки перевіряли двигун.",
          "— Ти хто? — почувся тихий тоненький голосочок.",
          "— Еееее, я Мілечка... А ти хто? І де це я?",
          "— Я Насінинка, найменша жителька Аграрної Країни. Це чарівна країна, де усі працюють для того, щоб дбати про землю і виростити щедрий і багатий урожай.",
          "— У Країні біда. У нас зараз все відбувається не так: техніка зупинилася, Велетні не працюють, весь урожай під загрозою. Кажуть, що зникла Велика Іскра, що живить усе навколо. Може ти тут не випадково, Мілечко? Може ти нам допоможеш?"
        ]}
        imagePosition="left"
        backgroundColor="bg-gradient-to-br from-yellow-50 to-amber-50"
      />

      <StorySection
        pageNumber={3}
        title="Ремонтна База"
        text={[
          "Поступово гігантські дерева-колоски закінчилися, здаля було видно величезну будівлю Ремонтної Бази. Тут стояло багато сільськогосподарської техніки.",
          "Насінинка розповіла подрузі: — Тут працюють Велетні Механіки, вони доглядають за всіма машинами: ремонтують, перевіряють справність механізмів.",
          "— Це дядечко Трактор, він дужий і сильний, хоч і буває впертим. А отам тітонька Сівалка — ще та жартівниця. Пані Вантажівка дуже любить подорожувати, а як голосно вона сміється! Десь всередині має бути дідусь Комбайн, найстарший і наймудріший на Ремонтній Базі.",
          "— Усі Велетні зараз в Лабораторії, та ми з вами не можемо туди поїхати, — почувся голос Комбайна.",
          "— Я можу! — вигукнула Міля. — Моя мама також працює у Лабораторії..."
        ]}
        imagePosition="right"
        backgroundColor="bg-gradient-to-br from-amber-50 to-yellow-50"
      />

      <StorySection
        pageNumber={4}
        title="Таємниця Лабораторії"
        text={[
          "Усередині лабораторії панувала метушня. Велетні Лаборанти в білих халатах уважно розглядали пробірки та вимірювальні прилади.",
          "— Вологість зовсім не така як треба!",
          "— Вентиляція слабка, зерно починає псуватися...",
          "Міля з Насінинкою сховалися за великим мішком і нашорошили вуха. Дівчинка помітила, що Велетні виглядають стурбовано, навіть трохи розгублено.",
          "— Чуєш? — прошепотіла Міля до Насінинки. — Там, у силосі Елеватора, мабуть, криється таємниця!",
          "— Так, — кивнула Насінинка. — Але ніхто з Велетнів не зможе туди потрапити, підземні ходи для них надто вузькі...",
          "— Тоді доведеться нам з тобою, — рішуче сказала дівчинка."
        ]}
        imagePosition="left"
        backgroundColor="bg-gradient-to-br from-orange-50 to-amber-50"
      />

      <StorySection
        pageNumber={5}
        title="Замок Елеватора"
        text={[
          "Дорога до Замку Елеватора була довгою. Чим ближче вони підходили, тим вищим і величнішим він здавався. Височенні труби-вежі сягали хмар, а залізні стіни огортав туман.",
          "— Я трохи боюся, — зізналася Насінинка, коли вони підійшли до важких воріт.",
          "— І я боюся, — щиро відповіла Міля. — Але якщо ми не спробуємо, урожай пропаде. Ходімо!",
          "Вони обійшли навколо Елеватора й знайшли вузенький лаз униз, у темні підземелля. Там було сиро й тісно. Кожен крок луною відбивався у вузькому проході.",
          "Довгий вузенький коридор вів у невеличку залу. І саме там, у найглибшому кутку, тремтіло слабеньке світло. Це була Велика Іскра. Та виглядала вона крихітною, ніби втомленою.",
          "Міля підійшла ближче і взяла у долоні маленький клубочок світла. 'Земля — це найбільша цінність. Хто її любить, той завжди матиме хліб', — згадалися слова тата."
        ]}
        imagePosition="right"
        backgroundColor="bg-gradient-to-br from-yellow-50 to-orange-50"
      />

      <StorySection
        pageNumber={6}
        title="Велике Диво"
        text={[
          "— І як я швидше цього не зрозуміла: усе в цьому світі живить любов, — на очах Мілечки забриніли сльози.",
          "— Мілю, дивись! — вигукнула Насінинка. Іскра у долонях дівчинки засвітилася яскравіше.",
          "— Швидше! Потрібно винести її з цього підземелля!",
          "Подруги мчали якомога швидше. З останніх сил вони піднялися по величезній драбині на найвищу вежу Елеватора.",
          "Міля підняла Іскру високо над головою: — Не зникай! Ти потрібна Аграрній Країні! Потрібна усім, хто любить свою справу усім серцем!",
          "І сталося диво: світло почало розгоратися дедалі яскравіше. Раптом усе навколо засяяло. Сонце прорізало хмари, поля засяяли золотом, техніка загуркотіла, комбайни і трактори ожили.",
          "— Дякую тобі, моя хоробра подруго. Ти врятувала нас усіх, — сказала Насінинка.",
          "— Я завжди пам'ятатиму тебе. І ти пам'ятай: поки у серці живе любов до землі й праці, Велика Іскра ніколи не згасне."
        ]}
        imagePosition="left"
        backgroundColor="bg-gradient-to-br from-amber-50 to-orange-50"
      />

      <StorySection
        pageNumber={7}
        title="Повернення додому"
        text={[
          "...прокинулася в маминих обіймах у машині. Авто вже їхало дорогою, а поруч виднівся справжній елеватор.",
          "— Доню, ти відпочила? — запитала мама лагідно.",
          "Міля кліпнула очима й не одразу зрозуміла, що сталося. У долоні вона стискала маленьку насінинку. Дівчинка розгублено глянула на неї, й раптом у голові промайнули знайомі слова: 'Дякую тобі, Мілечко. Я завжди тебе пам'ятатиму'.",
          "Міля аж підстрибнула на сидінні. Через вікно вона глянула на елеватор і загорілася бажанням швидше там усе роздивитися.",
          "Їй хотілося розповісти все-все, що з нею сталося, але дівчинка лише міцніше стиснула насінинку й усміхнулася.",
          "Виявляється, навіть маленька дівчинка може творити великі дива, а з найменшої насінинки виростає щедрий урожай. Міля знала: казка була справжньою, а Велика Іскра тепер завжди житиме у її серці."
        ]}
        imagePosition="right"
        backgroundColor="bg-gradient-to-br from-yellow-50 to-amber-50"
      />

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold mb-4">Кінець казки</h3>
            <p className="text-xl text-amber-100 mb-8">
              Нехай у вашому серці завжди живе Велика Іскра!
            </p>
            <div className="h-1 w-32 bg-gradient-to-r from-yellow-400 to-amber-400 mx-auto rounded-full" />
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

const StorySection = ({ pageNumber, title, text, imagePosition, backgroundColor = 'bg-white' }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  const isImageLeft = imagePosition === 'left';

  return (
    <section ref={ref} className={`${backgroundColor} py-20 px-4 relative overflow-hidden`}>
      <div className="max-w-6xl mx-auto">
        <div className={`grid md:grid-cols-2 gap-12 items-start ${isImageLeft ? 'md:grid-flow-dense' : ''}`}>
          {/* Image - Sticky on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`${isImageLeft ? 'md:col-start-1' : 'md:col-start-2'} relative md:sticky md:top-24`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img
                src={`/images/fairytale/page_${pageNumber}.jpg`}
                alt={`Сторінка ${pageNumber}`}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Decorative elements */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full opacity-60 blur-xl"
            />
            <motion.div
              animate={{
                y: [0, 10, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-orange-300 to-amber-400 rounded-full opacity-60 blur-xl"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`${isImageLeft ? 'md:col-start-2' : 'md:col-start-1'} space-y-6`}
          >
            <div className="inline-block">
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-semibold shadow-lg"
              >
                Розділ {pageNumber}
              </motion.span>
            </div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight"
            >
              {title}
            </motion.h2>

            <div className="space-y-4">
              {text.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.08 }}
                  className="text-lg text-gray-700 leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-200 to-amber-200 rounded-full opacity-20 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-amber-300 rounded-full opacity-20 blur-3xl -z-10" />
    </section>
  );
};

export default FairytaleLanding;