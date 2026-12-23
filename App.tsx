import {useEffect,useState,useRef} from 'react'
function jump(y:number){
  window.scrollTo({top:y*scale(),behavior:'smooth'})
}
const scale=()=>Math.min(innerWidth/1440,1)
export function App(){
  const [zoom,setZoom]=useState(scale)
  useEffect(()=>{
    const resize=()=>setZoom(scale())
    window.addEventListener('resize',resize)
    return ()=>window.removeEventListener('resize',resize)
  },[])
  return <main style={{zoom,width:1440,margin:'auto'}}><Design/></main>
}
const assetPathPrefix = "/assets";
const imgRectangle = `${assetPathPrefix}/531970a947474617.png`;
const imgRectangle1 = `${assetPathPrefix}/811aeb54ff702120.png`;
const imgRectangle2 = `${assetPathPrefix}/de9c05d8434b942b.png`;
const imgRectangle3 = `${assetPathPrefix}/77e0a742cfa1a615.png`;
const imgImage6 = `${assetPathPrefix}/bb3fa3f3180b1319.png`;
const imgRectangle4 = `${assetPathPrefix}/23f714908401d1ee.png`;
const imgLogoCity1 = `${assetPathPrefix}/d7bd77de63ef2af7.png`;
const imgRectangle5 = `${assetPathPrefix}/f143a33d7b335ddb.png`;
const imgImage1 = `${assetPathPrefix}/816288abaf8bf875.png`;
const imgImage2 = `${assetPathPrefix}/ae5f20f35d697473.png`;
const imgImage4 = `${assetPathPrefix}/816aa46b050537e1.png`;
const imgImage5 = `${assetPathPrefix}/05b74d05f150bd4f.png`;
const imgRectangle6 = `${assetPathPrefix}/68006e763b2c881a.png`;
const imgRectangle7 = `${assetPathPrefix}/74106dc71da026d6.png`;
const imgRectangle8 = `${assetPathPrefix}/df52ee57ec3735d8.png`;
const imgRectangle9 = `${assetPathPrefix}/0f3422e97795e3d9.png`;
const imgRectangle10 = `${assetPathPrefix}/f62656d0b5ec5772.png`;
const imgRectangle11 = `${assetPathPrefix}/979ea24cea852402.png`;
const imgLine3 = `${assetPathPrefix}/39abe84e1b9ca76c.svg`;
const imgLine4 = `${assetPathPrefix}/1351ab78da6cfd9d.svg`;
const imgLine5 = `${assetPathPrefix}/e72618f8a769d226.svg`;
const imgVector = `${assetPathPrefix}/b1bbcf686667ab0f.svg`;
const imgFrame = `${assetPathPrefix}/fd22cdb48c57943e.svg`;
const imgFrame1 = `${assetPathPrefix}/a14e66030eb99a0a.svg`;
const imgFrame2 = `${assetPathPrefix}/51d10de9f84a7196.svg`;
const imgFrame3 = `${assetPathPrefix}/a3c33a6a1734cf93.svg`;
const imgVector1 = `${assetPathPrefix}/92613c4a7cae114b.svg`;
const imgGroup = `${assetPathPrefix}/b40763352c046463.svg`;
const imgArcticonsFastShopping = `${assetPathPrefix}/2e48da9ab6d452a0.svg`;
const imgCilMoodVeryGood = `${assetPathPrefix}/4328afb9ad718dd2.svg`;
const imgPhMountainsThin = `${assetPathPrefix}/f76a4d36902b494f.svg`;
const imgVector2 = `${assetPathPrefix}/06718cb4e682b407.svg`;
const imgFrame4 = `${assetPathPrefix}/81f8e65ff5fcda3a.svg`;
const imgLine6 = `${assetPathPrefix}/cbc6686efdbfc35b.svg`;
const imgPolygon5 = `${assetPathPrefix}/fe35986e44335df8.svg`;
const imgPolygon8 = `${assetPathPrefix}/de1071bb718b4c96.svg`;
const imgEvaArrowForwardOutline = `${assetPathPrefix}/d6573609a192affd.svg`;
const imgLine = `${assetPathPrefix}/7f2e99860e574081.svg`;
const imgLine1 = `${assetPathPrefix}/8148b2531210e613.svg`;
const imgLine2 = `${assetPathPrefix}/0042cb90390acfad.svg`;
const imgEssentialIconsSend = `${assetPathPrefix}/0c0dbfd79a869816.svg`;
const imgGroup411 = `${assetPathPrefix}/283a7d3484e0a0d8.svg`;
const imgGroup431 = `${assetPathPrefix}/30b525ac24f7a80c.svg`;
const imgGroup451 = `${assetPathPrefix}/15f9c34356eb95e1.svg`;
const imgGroup381 = `${assetPathPrefix}/235b17e5746d91f6.svg`;
const imgVideocam24Px = `${assetPathPrefix}/4eb60e44b2b15fac.svg`;
const imgGroup391 = `${assetPathPrefix}/ee03effe0564f64c.svg`;

function Gallery(){
  const gallery=useRef<HTMLButtonElement>(null)
  const [slide,setSlide]=useState(0)
  useEffect(()=>{
    let timer: number | undefined
    const observer=new IntersectionObserver(([entry])=>{
      window.clearInterval(timer)
      if(entry.intersectionRatio>=0.4){
        timer=window.setInterval(()=>setSlide(i=>(i+1)%4),5000)
      } else {
        setSlide(0)
      }
    },{threshold:0.4})
    if(gallery.current) observer.observe(gallery.current)
    return ()=>{observer.disconnect(); window.clearInterval(timer)}
  },[])
  return <button ref={gallery} aria-label="Следующее фото" onClick={()=>setSlide((slide+1)%4)} className="absolute left-[123px] top-[2067px] h-[720px] w-[1440px] cursor-pointer">
    <img className="size-full object-cover" src={[imgRectangle,imgRectangle1,imgRectangle2,imgRectangle3][slide]} alt="Экстерьер RAMS City"/>
  </button>
}

function Videocam24Px({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[calc(75%+32px)] size-[33px] top-[6396px]"} data-node-id="23:29" data-name="videocam_24px">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVideocam24Px} />
    </div>
  );
}

export default function Design() {
  return (
    <div className="bg-white relative w-[1440px] h-[6603px] overflow-hidden" data-node-id="1:2" data-name="design">
      <div className="absolute bg-gradient-to-b from-[#e76b4770] h-[37px] left-[calc(91.67%-101px)] rounded-[20px] to-[#e76b47f7] top-[96px] w-[123px]" data-node-id="2:14" />
      <div className="absolute bg-gradient-to-b from-[#e76b4770] h-[37px] left-[60px] rounded-[20px] to-[#e76b47f7] top-[631px] w-[241px]" data-node-id="2:18" />
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-medium leading-[0] left-[calc(91.67%-39.5px)] not-italic text-[12px] text-center text-white top-[99px] whitespace-nowrap" data-node-id="2:16">
        <p className="leading-[15px] mb-0 whitespace-pre">{`ЗАКАЗАТЬ `}</p>
        <p className="leading-[15px] whitespace-pre">ЗВОНОК</p>
      </div>
      <button className="[word-break:break-word] absolute font-medium leading-[100px] left-[calc(16.67%+122px)] not-italic text-[20px] text-black top-[63px] whitespace-nowrap" data-node-id="2:5" onClick={()=>jump(950)}>
        О КОМПЛЕКСЕ
      </button>
      <button className="[word-break:break-word] absolute font-medium leading-[100px] left-[calc(33.33%+58px)] not-italic text-[20px] text-black top-[63px] whitespace-nowrap" data-node-id="2:6" onClick={()=>jump(1800)}>
        ГАЛЕРЕЯ
      </button>
      <button className="[word-break:break-word] absolute font-medium leading-[100px] left-[calc(41.67%+55px)] not-italic text-[20px] text-black top-[64px] whitespace-nowrap" data-node-id="2:7" onClick={()=>jump(2800)}>
        ПРЕИМУЩЕСТВА
      </button>
      <button className="[word-break:break-word] absolute font-medium leading-[100px] left-[calc(58.33%+16px)] not-italic text-[20px] text-black top-[63px] whitespace-nowrap" data-node-id="2:8" onClick={()=>jump(4930)}>
        ВЫБОР КВАРТИРЫ
      </button>
      <button className="[word-break:break-word] absolute font-medium leading-[100px] left-[calc(75%-7px)] not-italic text-[20px] text-black top-[64px] whitespace-nowrap" data-node-id="2:9" onClick={()=>jump(6120)}>
        КОНТАКТЫ
      </button>
      <div className="absolute h-[928.8px] left-0 top-[3853px] w-[1440px]" data-node-id="20:80" data-name="image 6">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6} />
      </div>
      <div className="absolute h-[635px] left-[calc(41.67%+11px)] rounded-[40px] top-[221px] w-[916px]" data-node-id="2:12">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[40px] size-full" src={imgRectangle4} />
      </div>
      <div className="absolute h-[55px] left-[129px] top-[72px] w-[162px]" data-node-id="2:13" data-name="logo-city 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoCity1} />
      </div>
      <p className="[word-break:break-word] absolute bg-clip-text font-bold h-[167px] leading-[50px] left-[60px] mix-blend-darken not-italic text-[40px] text-[transparent] top-[449px] w-[466px]" data-node-id="2:17" style={{ backgroundImage: "linear-gradient(111.68729767029079deg, rgba(232, 111, 76, 0.31) -21.788%, rgb(232, 111, 76) 81.865%)" }}>
        ВАШ НОВЫЙ УРОВЕНЬ КРАСИВОЙ ЖИЗНИ
      </p>
      <div className="absolute bg-[#9dc6df] h-[422px] left-0 rounded-tl-[40px] rounded-tr-[40px] top-[3653px] w-[1440px]" data-node-id="20:57" />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-medium leading-[20px] left-[180.5px] not-italic text-[16px] text-center text-white top-[640px] whitespace-nowrap" data-node-id="2:19">
        СКАЧАТЬ ПРЕЗЕНТАЦИЮ
      </p>
      <div className="absolute h-[798px] left-0 mix-blend-darken rounded-bl-[40px] rounded-br-[40px] rounded-tl-[40px] top-[950px] w-[1440px]" data-node-id="3:20" style={{ backgroundImage: "linear-gradient(250.41227501617135deg, rgba(231, 107, 71, 0.44) -8.4979%, rgba(231, 107, 71, 0.44) 54.449%, rgba(177, 61, 27, 0.44) 102.79%)" }} />
      <div className="absolute h-0 left-[120px] top-[1113px] w-[307.08px]" data-node-id="3:27">
        <div className="absolute inset-[-5px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine3} />
        </div>
      </div>
      <div className="absolute h-0 left-[calc(83.33%-66px)] top-[1874px] w-[186px]" data-node-id="4:2">
        <div className="absolute inset-[-2.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine4} />
        </div>
      </div>
      <div className="absolute h-0 left-[calc(83.33%-66px)] top-[1874px] w-[190px]" data-node-id="20:59">
        <div className="absolute inset-[-2.5px_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine5} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-bold h-[65px] leading-[50px] left-[120px] not-italic text-[40px] text-white top-[1048px] w-[334px]" data-node-id="3:28">
        О КОМПЛЕКСЕ
      </p>
      <p className="-translate-x-full [word-break:break-word] absolute font-bold h-[65px] leading-[50px] left-[calc(66.67%+360px)] not-italic text-[40px] text-black text-right top-[1820px] w-[334px]" data-node-id="4:4">
        ГАЛЕРЕЯ
      </p>
      <div className="[word-break:break-word] absolute font-medium h-[462px] leading-[0] left-[120px] not-italic text-[20px] text-white top-[1162px] w-[487px] whitespace-pre-wrap" data-node-id="3:29">
        <p className="leading-[20px] mb-0">ЖК RAMS CITY – это не просто жилой комплекс, а семейное пространство, где вас ждут:</p>
        <p className="leading-[20px] mb-0">​</p>
        <p className="leading-[20px] mb-0">• современные детские площадки и места для отдыха всех домочадцев</p>
        <p className="leading-[20px] mb-0">​</p>
        <p className="leading-[20px] mb-0">• аллеи для прогулок с зонами для пикников</p>
        <p className="leading-[20px] mb-0">​</p>
        <p className="leading-[20px] mb-0">• набережная Большой Алматинки и близость к самым большим ТРЦ Алматы</p>
        <p className="leading-[20px] mb-0">​</p>
        <p className="leading-[20px] mb-0">• уникальный многофункциональный современный RAMS бульвар для незабываемого отдыха с близкими и родными</p>
        <p className="leading-[20px] mb-0">​</p>
        <p className="leading-[20px] mb-0">А все вместе это эталонный пример сочетания премиальной инфраструктуры и суперцены!</p>
        <p className="leading-[20px] mb-0">​</p>
        <p className="leading-[20px]">ЖК RAMS CITY – это место для тех, кто хочет получить максимум от жизни!</p>
      </div>
      <div className="absolute h-[453px] left-[calc(41.67%+54px)] top-[1126px] w-[708px]" data-node-id="3:34" data-name="Rectangle">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="453" src={imgRectangle5} width="708" />
      </div>
      <Gallery />
      <div className="absolute inset-[2.48%_92.36%_94.49%_-6.25%]" data-node-id="8:126" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
      </div>
      <div className="absolute contents left-[calc(16.67%+140px)] top-[687px]" data-node-id="8:127">
        <div className="absolute left-[calc(16.67%+140px)] size-[113px] top-[687px]" data-node-id="8:128" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
        </div>
      </div>
      <div className="absolute contents left-[calc(16.67%+140px)] top-[687px]" data-node-id="23:91">
        <div className="absolute left-[calc(16.67%+140px)] size-[113px] top-[687px]" data-node-id="23:92" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
        </div>
      </div>
      <div className="absolute flex h-[59px] items-center justify-center left-[calc(66.67%+7px)] top-[1624px] w-[204px]" data-node-id="8:165">
        <div className="-rotate-90 flex-none">
          <div className="h-[204px] relative w-[59px]" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
          </div>
        </div>
      </div>
      <div className="absolute h-[204px] left-[calc(100%-115px)] top-[4900px] w-[59px]" data-node-id="23:78" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
      </div>
      <div className="absolute inset-[41.28%_93.4%_56.34%_-3.54%]" data-node-id="8:178" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
      </div>
      <div className="absolute h-[183px] left-[62px] rounded-[40px] top-[2557px] w-[618px]" data-node-id="8:179" style={{ backgroundImage: "linear-gradient(245.27259146759883deg, rgb(231, 107, 71) 16.284%, rgb(255, 255, 255) 103.42%)" }} />
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-bold h-[58px] leading-[50px] left-[354.5px] not-italic text-[40px] text-black text-center top-[2577px] w-[537px]" data-node-id="8:122">
        Удивительный экстерьер
      </p>
      <p className="[word-break:break-word] absolute font-medium h-[109px] leading-[24px] left-[95px] not-italic text-[20px] text-black top-[2635px] w-[556px]" data-node-id="8:123">
        Для создания дизайна экстерьера компания RAMS Qazaqstan привлекла одно из лучших международных архитектурных бюро - DOME+Partners.
      </p>
      <div className="absolute flex h-[59px] items-center justify-center left-[calc(75%-5px)] top-[2694px] w-[204px]" data-node-id="8:180">
        <div className="-rotate-90 flex-none">
          <div className="h-[204px] relative w-[59px]" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-[calc(33.33%+70px)] top-[2805px]" data-node-id="20:7">
        <div className="absolute bg-[#f1f6f9] left-[calc(33.33%+70px)] rounded-[30px] size-[350px] top-[2805px]" data-node-id="8:195" />
        <div className="absolute left-[calc(33.33%+92px)] overflow-clip size-[96px] top-[2822px]" data-node-id="8:204" data-name="tabler:building-warehouse">
          <div className="absolute inset-[16.67%_12.5%_12.5%_12.5%]" data-node-id="8:205" data-name="Group">
            <div className="absolute inset-[-1.47%_-1.39%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup} />
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-bold h-[61px] leading-[20px] left-[calc(41.67%+81px)] not-italic text-[16px] text-black top-[2859px] w-[182px]" data-node-id="8:225">
          Перспективный семейный район
        </p>
      </div>
      <div className="absolute contents left-[calc(33.33%+70px)] top-[3229px]" data-node-id="20:11">
        <div className="absolute bg-[#f1f6f9] left-[calc(33.33%+70px)] rounded-[30px] size-[350px] top-[3229px]" data-node-id="8:196" />
        <div className="absolute left-[calc(33.33%+80px)] size-[96px] top-[3259px]" data-node-id="8:215" data-name="arcticons:fast-shopping">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArcticonsFastShopping} />
        </div>
        <p className="[word-break:break-word] absolute font-bold h-[61px] leading-[20px] left-[calc(41.67%+68px)] not-italic text-[16px] text-black top-[3288px] w-[182px]" data-node-id="8:227">
          Близость к крупнейшим ТРЦ
        </p>
      </div>
      <div className="absolute contents left-[calc(66.67%+13px)] top-[3229px]" data-node-id="20:10">
        <div className="absolute bg-[#f1f6f9] left-[calc(66.67%+13px)] rounded-[30px] size-[350px] top-[3229px]" data-node-id="8:198" />
        <div className="absolute left-[calc(66.67%+35px)] size-[96px] top-[3259px]" data-node-id="8:221" data-name="cil:mood-very-good">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCilMoodVeryGood} />
        </div>
        <p className="[word-break:break-word] absolute font-bold h-[61px] leading-[20px] left-[calc(75%+23px)] not-italic text-[16px] text-black top-[3288px] w-[182px]" data-node-id="8:228">
          Привлекательные условия для покупки
        </p>
      </div>
      <div className="absolute contents left-[calc(66.67%+10px)] top-[2805px]" data-node-id="20:9">
        <div className="absolute contents left-[calc(66.67%+10px)] top-[2805px]" data-node-id="20:8">
          <div className="absolute bg-[#f1f6f9] left-[calc(66.67%+10px)] rounded-[30px] size-[350px] top-[2805px]" data-node-id="8:197" />
        </div>
        <div className="absolute left-[calc(66.67%+20px)] size-[96px] top-[2827px]" data-node-id="8:209" data-name="ph:mountains-thin">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPhMountainsThin} />
        </div>
        <p className="[word-break:break-word] absolute font-bold h-[61px] leading-[20px] left-[calc(75%+19px)] not-italic text-[16px] text-black top-[2874px] w-[182px]" data-node-id="8:226">
          Гармония с природой
        </p>
      </div>
      <div className="[word-break:break-word] absolute font-medium h-[176px] leading-[0] left-[calc(33.33%+92px)] not-italic text-[16px] text-black top-[2935px] w-[291px] whitespace-pre-wrap" data-node-id="20:12">
        <p className="leading-[20px] mb-0">{`Благодаря отличной локации, район растет и развивается. Насыщенная инфраструктура пополняется новыми объектами – торговыми центрами и супермаркетами, детскими садами и школами. `}</p>
        <p className="leading-[20px] mb-0">{`RAMS City – семейный район `}</p>
        <p className="leading-[20px]">с блестящими перспективами!</p>
      </div>
      <div className="[word-break:break-word] absolute font-medium h-[176px] leading-[0] left-[calc(33.33%+92px)] not-italic text-[16px] text-black top-[3368px] w-[291px] whitespace-pre-wrap" data-node-id="20:14">
        <p className="leading-[20px] mb-0">{`Жизнь в RAMS City - полна ярких красок и впечатлений. В 5-ти минутах езды от вашего дома расположены крупнейшие ТРК ADK и ТРЦ Mega. А значит вам гарантированы головокружительный шопинг `}</p>
        <p className="leading-[20px]">и увлекательный досуг.</p>
      </div>
      <div className="[word-break:break-word] absolute font-medium h-[176px] leading-[0] left-[calc(66.67%+36px)] not-italic text-[16px] text-black top-[3368px] w-[291px] whitespace-pre-wrap" data-node-id="20:15">
        <p className="leading-[20px] mb-0">{`Вы покупаете квартиру практически в центре мегаполиса по исключительно привлекательной цене. Получаете супервыгодное условие – 24 месяцев рассрочки `}</p>
        <p className="leading-[20px] mb-0">{`от застройщика и делаете шаг `}</p>
        <p className="leading-[20px]">в новую жизнь!</p>
      </div>
      <div className="[word-break:break-word] absolute font-medium h-[176px] leading-[0] left-[calc(66.67%+36px)] not-italic text-[16px] text-black top-[2935px] w-[291px] whitespace-pre-wrap" data-node-id="20:13">
        <p className="leading-[20px] mb-0">{`Уникальный микроклимат RAMS City создан самой природой. Чистый воздух, набережная реки Большая Алматинка `}</p>
        <p className="leading-[20px]">и Ботанический сад – слагаемые гармонии природы и города.</p>
      </div>
      <div className="[word-break:break-word] absolute font-medium h-[128px] leading-[0] left-[95px] not-italic text-[20px] text-black top-[3189px] w-[373px] whitespace-pre-wrap" data-node-id="20:16">
        <p className="leading-[24px] mb-0">{`Пространство RAMS City создано `}</p>
        <p className="leading-[24px] mb-0">{`в лучших традициях европейских жилых кварталов. В шаге от вашего дома есть все, что требуется: бутики и магазины, кофейни `}</p>
        <p className="leading-[24px] mb-0">{`и рестораны, салоны красоты `}</p>
        <p className="leading-[24px]">и центры развития детей.</p>
      </div>
      <div className="[word-break:break-word] absolute font-bold h-[120px] leading-[0] left-[95px] not-italic text-[40px] text-black top-[3035px] w-[340px] whitespace-pre-wrap" data-node-id="20:17">
        <p className="leading-[45px] mb-0">{`Парк, магазины и дом – все `}</p>
        <p className="leading-[45px]">на одном месте!</p>
      </div>
      <div className="absolute inset-[66.06%_95.69%_31.55%_-2.85%]" data-node-id="20:18" data-name="Vector">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
      </div>
      <div className="absolute contents left-[197px] top-[3408px]" data-node-id="20:19">
        <div className="absolute left-[197px] size-[136px] top-[3408px]" data-node-id="20:20" data-name="Frame">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
        </div>
      </div>
      <p className="-translate-x-full [word-break:break-word] absolute font-bold leading-[50px] left-[calc(50%+596px)] not-italic text-[40px] text-black text-right top-[3697px] whitespace-nowrap" data-node-id="20:58">
        СПОСОБЫ ПРИОБРЕТЕНИЯ
      </p>
      <div className="absolute h-0 left-[calc(50%+41px)] top-[3754px] w-[560px]" data-node-id="20:60">
        <div className="absolute inset-[-5px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine6} />
        </div>
      </div>
      <div className="absolute h-[99px] left-[123px] top-[3803px] w-[98px]" data-node-id="20:62" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <div className="absolute left-[calc(16.67%+140px)] size-[99px] top-[3803px]" data-node-id="20:64" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="absolute h-[99px] left-[calc(41.67%+42px)] top-[3805px] w-[98px]" data-node-id="20:66" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <div className="absolute left-[calc(66.67%-45px)] size-[99px] top-[3803px]" data-node-id="20:68" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      <div className="absolute left-[calc(91.67%-99px)] size-[99px] top-[3803px]" data-node-id="20:70" data-name="image 5">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-bold h-[53px] leading-[0] left-[168.5px] not-italic text-[20px] text-black text-center top-[3941px] w-[201px]" data-node-id="20:71">
        <p className="leading-[25px] mb-0">РАССРОЧКА</p>
        <p className="leading-[25px] text-[#e06351]">24 МЕС</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-bold h-[53px] leading-[0] left-[calc(83.33%+70.5px)] not-italic text-[20px] text-black text-center top-[3941px] w-[201px]" data-node-id="20:74">
        <p className="leading-[25px] mb-0">ПЕНСИОННЫЕ</p>
        <p className="leading-[25px] text-[#e06351]">НАКОПЛЕНИЯ</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-bold h-[53px] leading-[0] left-[calc(58.33%+124.5px)] not-italic text-[20px] text-black text-center top-[3941px] w-[201px]" data-node-id="20:75">
        <p className="leading-[25px] mb-0">ПРОГРАММА</p>
        <p className="leading-[25px] text-[#e06351]">TRADE-IN</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-bold h-[53px] leading-[0] left-[calc(16.67%+195.5px)] not-italic text-[20px] text-black text-center top-[3941px] w-[201px]" data-node-id="20:72">
        <p className="leading-[25px] mb-0">ИПОТЕКА</p>
        <p className="leading-[25px] text-[#e76b47f7]">9 %</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-bold h-[53px] leading-[0] left-[calc(33.33%+210.5px)] not-italic text-[20px] text-black text-center top-[3941px] w-[201px]" data-node-id="20:73">
        <p className="leading-[25px] mb-0">МАШИНА</p>
        <p className="leading-[25px] text-[#e06351]">НА КВАРТИРУ</p>
      </div>
      <div className="absolute contents left-[155px] top-[4677px]" data-node-id="20:83" data-name="персональные">
        <div className="absolute bg-[#e76b47f7] h-[193px] left-[155px] rounded-[10px] shadow-[0px_5px_28px_0px_#33333340] top-[4677px] w-[1130px]" data-node-id="20:84" />
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-bold leading-[normal] left-[calc(29.17%+59px)] not-italic text-[30px] text-center text-white top-[4700px] uppercase whitespace-nowrap" data-node-id="20:85">
          ПЕРСОНАЛЬНЫЕ УСЛОВИЯ
        </p>
        <div className="absolute contents left-[calc(8.33%+150px)] top-[4752px]" data-node-id="20:86">
          <div className="absolute contents left-[calc(8.33%+150px)] top-[4752px]" data-node-id="20:87">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-normal leading-[normal] left-[calc(12.5%+120.5px)] not-italic text-[14px] text-center text-white top-[4752px] whitespace-nowrap" data-node-id="20:88">
              Имя
            </p>
            <div className="absolute contents left-[calc(8.33%+150px)] top-[4778px]" data-node-id="20:89">
              <div className="absolute bg-white h-[45px] left-[calc(8.33%+150px)] rounded-[10px] top-[4778px] w-[286px]" data-node-id="20:90" />
              <input aria-label="Ваше Имя" type="text" placeholder="Ваше Имя" className="absolute top-[4778px] left-[270px] w-[286px] h-[45px] px-5 text-[14px] rounded-[10px] placeholder:text-[#676767]" />
              <div className="absolute flex h-[9px] items-center justify-center left-[calc(33.33%+47px)] top-[4798px] w-[5.196px]" data-node-id="20:92">
                <div className="flex-none rotate-180">
                  <div className="h-[9px] relative w-[5.196px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPolygon5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[calc(33.33%+97px)] top-[4752px]" data-node-id="20:93">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-normal leading-[normal] left-[calc(37.5%+70.5px)] not-italic text-[14px] text-center text-white top-[4752px] whitespace-nowrap" data-node-id="20:94">
              Телефон
            </p>
            <div className="absolute contents left-[calc(33.33%+97px)] top-[4778px]" data-node-id="20:95">
              <div className="absolute bg-white h-[45px] left-[calc(33.33%+97px)] rounded-[10px] top-[4778px] w-[286px]" data-node-id="20:96" />
              <input aria-label="Ваш номер телефона" type="tel" placeholder="Ваш номер телефона" className="absolute top-[4778px] left-[577px] w-[286px] h-[45px] px-5 text-[14px] rounded-[10px] placeholder:text-[#676767]" />
            </div>
          </div>
          <div className="absolute contents left-[calc(58.33%+41px)] top-[4752px]" data-node-id="20:99">
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-normal leading-[normal] left-[calc(62.5%+9px)] not-italic text-[14px] text-center text-white top-[4752px] whitespace-nowrap" data-node-id="20:100">
              Бюджет
            </p>
            <div className="absolute contents left-[calc(58.33%+44px)] top-[4778px]" data-node-id="20:101">
              <div className="absolute bg-white h-[45px] left-[calc(58.33%+44px)] rounded-[10px] top-[4778px] w-[286px]" data-node-id="20:102" />
              <input aria-label="15 000 000-25 000 000" type="text" placeholder="15 000 000-25 000 000" className="absolute top-[4778px] left-[884px] w-[286px] h-[45px] px-5 text-[14px] rounded-[10px] placeholder:text-[#676767]" />
              <div className="absolute flex items-center justify-center left-[calc(83.33%-65px)] size-[12px] top-[4795px]" data-node-id="20:104">
                <div className="flex-none rotate-180">
                  <div className="relative size-[12px]">
                    <div className="absolute bottom-1/4 left-[6.7%] right-[6.7%] top-0">
                      <img alt="" className="block max-w-none size-full" src={imgPolygon8} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents left-[calc(58.33%+44px)] top-[4842px]" data-node-id="20:105">
            <div className="absolute bg-black h-[45px] left-[calc(58.33%+44px)] rounded-[10px] top-[4842px] w-[286px]" data-node-id="20:106" />
            <div className="absolute contents left-[calc(66.67%+10px)] top-[4856px]" data-node-id="20:107">
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-bold leading-[normal] left-[calc(66.67%+53.5px)] not-italic text-[15px] text-center text-white top-[4856px] whitespace-nowrap" data-node-id="20:108">
                Рассчитать
              </p>
              <div className="absolute contents inset-[92.66%_23.54%_7.08%_74.72%]" data-node-id="20:109" data-name="Group">
                <div className="absolute inset-[92.66%_23.54%_7.08%_74.72%]" data-node-id="20:110" data-name="eva:arrow-forward-outline">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEvaArrowForwardOutline} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f1f6f9] h-[400px] left-[155px] rounded-[30px] top-[5002px] w-[350px]" data-node-id="20:121" />
      <div className="absolute bg-[#f1f6f9] h-[400px] left-[155px] rounded-[30px] top-[5464px] w-[350px]" data-node-id="20:124" />
      <div className="absolute bg-[#f1f6f9] h-[400px] left-[calc(66.67%-25px)] rounded-[30px] top-[5002px] w-[350px]" data-node-id="20:122" />
      <div className="absolute bg-[#f1f6f9] h-[400px] left-[calc(33.33%+65px)] rounded-[30px] top-[5002px] w-[350px]" data-node-id="20:123" />
      <div className="absolute bg-[#f1f6f9] h-[400px] left-[calc(33.33%+65px)] rounded-[30px] top-[5464px] w-[350px]" data-node-id="20:125" />
      <div className="absolute bg-[#f1f6f9] h-[400px] left-[calc(66.67%-23px)] rounded-[30px] top-[5464px] w-[350px]" data-node-id="20:126" />
      <div className="absolute h-[320px] left-[155px] mix-blend-darken rounded-tl-[30px] rounded-tr-[30px] top-[5002px] w-[350px]" data-node-id="20:116" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[30px] rounded-tr-[30px] size-full" src={imgRectangle6} />
      </div>
      <div className="absolute h-[320px] left-[calc(33.33%+65px)] mix-blend-darken rounded-tl-[30px] rounded-tr-[30px] top-[5002px] w-[350px]" data-node-id="20:119" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[30px] rounded-tr-[30px] size-full" src={imgRectangle7} />
      </div>
      <div className="absolute h-[320px] left-[calc(66.67%-25px)] mix-blend-darken rounded-tl-[30px] rounded-tr-[30px] top-[5002px] w-[350px]" data-node-id="20:115" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[30px] rounded-tr-[30px] size-full" src={imgRectangle8} />
      </div>
      <div className="absolute h-[320px] left-[155px] mix-blend-darken top-[5464px] w-[350px]" data-node-id="20:118" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle9} />
      </div>
      <div className="absolute h-[320px] left-[calc(33.33%+65px)] mix-blend-darken top-[5464px] w-[350px]" data-node-id="20:120" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle10} />
      </div>
      <div className="absolute h-[320px] left-[calc(66.67%-23px)] mix-blend-darken top-[5464px] w-[350px]" data-node-id="20:117" data-name="Rectangle">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle11} />
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-medium h-[59px] leading-[0] left-[calc(33.33%+240.5px)] not-italic text-[20px] text-black text-center top-[5796px] w-[281px]" data-node-id="20:127">
        <p className="leading-[normal] mb-0 text-[#e76b47f7]">3 комнатная</p>
        <p className="leading-[normal] mb-0">Площадъ 84,7 м2</p>
        <p className="leading-[normal]">​</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-medium h-[59px] leading-[0] left-[calc(33.33%+239.5px)] not-italic text-[20px] text-black text-center top-[5333px] w-[281px]" data-node-id="20:131">
        <p className="leading-[normal] mb-0 text-[#e76b47f7]">3 комнатная</p>
        <p className="leading-[normal] mb-0">Площадъ 82,5 м2</p>
        <p className="leading-[normal]">​</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-medium h-[59px] leading-[0] left-[calc(66.67%+149.5px)] not-italic text-[20px] text-black text-center top-[5333px] w-[281px]" data-node-id="20:132">
        <p className="leading-[normal] mb-0 text-[#e76b47f7]">3 комнатная</p>
        <p className="leading-[normal] mb-0">Площадъ 80 м2</p>
        <p className="leading-[normal]">​</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-medium h-[59px] leading-[0] left-[330.5px] not-italic text-[20px] text-black text-center top-[5333px] w-[281px]" data-node-id="20:130">
        <p className="leading-[normal] mb-0 text-[#e76b47f7]">2 комнатная</p>
        <p className="leading-[normal] mb-0">Площадъ 59,5 м2</p>
        <p className="leading-[normal]">​</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-medium h-[59px] leading-[0] left-[330.5px] not-italic text-[20px] text-black text-center top-[5796px] w-[281px]" data-node-id="20:129">
        <p className="leading-[normal] mb-0 text-[#e76b47f7]">3 комнатная</p>
        <p className="leading-[normal] mb-0">Площадъ 108,1 м2</p>
        <p className="leading-[normal]">​</p>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-medium h-[59px] leading-[0] left-[calc(66.67%+151.5px)] not-italic text-[20px] text-black text-center top-[5796px] w-[281px]" data-node-id="20:128">
        <p className="leading-[normal] mb-0 text-[#e76b47f7]">1 комнатная</p>
        <p className="leading-[normal] mb-0">Площадъ 29,7 м2</p>
        <p className="leading-[normal]">​</p>
      </div>
      <div className="absolute contents inset-[90.1%_10.28%_8.12%_9.51%]" data-node-id="20:136" data-name="Stats">
        <div className="absolute contents inset-[90.1%_69.65%_8.12%_9.51%]" data-node-id="20:137" data-name="1">
          <div className="[word-break:break-word] absolute contents inset-[90.1%_70.42%_8.15%_9.51%] not-italic text-[#18191f]" data-node-id="20:138" data-name="Details">
            <p className="absolute font-extrabold inset-[90.1%_70.42%_8.94%_9.51%] leading-[64px] text-[48px]" data-node-id="20:139" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              2 000 000+
            </p>
            <p className="absolute font-normal inset-[91.06%_72.78%_8.15%_9.51%] leading-[20px] text-[16px]" data-node-id="20:140" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              квадратных метров, сданных в эксплутацию
            </p>
          </div>
          <div className="absolute inset-[91.85%_69.65%_8.12%_9.51%]" data-node-id="20:141" data-name="Line">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLine} />
          </div>
        </div>
        <div className="absolute contents inset-[90.1%_49.86%_8.12%_32.43%]" data-node-id="20:142" data-name="2">
          <div className="[word-break:break-word] absolute contents inset-[90.1%_49.86%_8.15%_32.43%] not-italic text-[#18191f]" data-node-id="20:143" data-name="Details">
            <p className="absolute font-extrabold inset-[90.1%_49.86%_8.93%_32.43%] leading-[64px] text-[48px]" data-node-id="20:144" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              20 000+
            </p>
            <p className="absolute font-normal inset-[91.07%_49.86%_8.15%_32.43%] leading-[20px] text-[16px]" data-node-id="20:145" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              семей, проживающих в наших жилых комплексах
            </p>
          </div>
          <div className="absolute inset-[91.85%_50.21%_8.12%_32.43%]" data-node-id="20:146" data-name="Line">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLine1} />
          </div>
        </div>
        <div className="absolute contents inset-[90.1%_30.07%_8.12%_52.22%]" data-node-id="20:147" data-name="3">
          <div className="[word-break:break-word] absolute contents inset-[90.1%_30.07%_8.15%_52.22%] not-italic text-[#18191f]" data-node-id="20:148" data-name="Details">
            <p className="absolute font-extrabold inset-[90.1%_30.07%_8.93%_52.22%] leading-[64px] text-[48px]" data-node-id="20:149" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              1500+
            </p>
            <div className="absolute font-normal inset-[91.07%_30.07%_8.15%_52.22%] leading-[0] text-[16px] whitespace-pre-wrap" data-node-id="20:150" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              <p className="leading-[20px] mb-0">{`сотрудников, работающих `}</p>
              <p className="leading-[20px]">в компании</p>
            </div>
          </div>
          <div className="absolute inset-[91.85%_30.07%_8.12%_52.22%]" data-node-id="20:151" data-name="Line">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLine2} />
          </div>
        </div>
        <div className="absolute contents inset-[90.1%_10.28%_8.12%_72.01%]" data-node-id="20:152" data-name="4">
          <div className="[word-break:break-word] absolute contents inset-[90.1%_10.28%_8.15%_72.01%] not-italic text-[#18191f]" data-node-id="20:153" data-name="Details">
            <p className="absolute font-extrabold inset-[90.1%_10.28%_8.93%_72.01%] leading-[64px] text-[48px]" data-node-id="20:154" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              25
            </p>
            <p className="absolute font-normal inset-[91.07%_10.28%_8.15%_72.01%] leading-[20px] text-[16px]" data-node-id="20:155" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              лет строительства жилых комплексов для Вас
            </p>
          </div>
          <div className="absolute inset-[91.85%_10.28%_8.12%_72.01%]" data-node-id="20:156" data-name="Line">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLine2} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-0 top-[6135px]" data-node-id="20:162" data-name="Footer">
        <div className="absolute bg-[#000000cf] h-[468px] left-0 top-[6135px] w-[1440px]" data-node-id="20:163" />
        <div className="absolute contents left-[98px] top-[6234px]" data-node-id="20:164" data-name="Company Info">
          <div className="absolute h-[39.64px] left-[98px] top-[6234px] w-[120.054px]" data-node-id="20:165" data-name="Logotype / Light" />
          <div className="[word-break:break-word] absolute font-['Montserrat'] font-normal h-[29.73px] leading-[0] left-[98.48px] not-italic text-[0px] text-white top-[6324.67px] w-[292.131px]" data-node-id="20:176">
            <p className="font-bold leading-[24px] mb-0 text-[16px]">+7 (727) 222 4444</p>
            <p className="leading-[24px] text-[16px]">Бесплатный звонок</p>
          </div>
        </div>
        <div className="absolute contents inset-[93.73%_30.06%_4.02%_51.39%]" data-node-id="20:178" data-name="Links">
          <div className="absolute contents inset-[93.73%_30.06%_4.02%_51.39%]" data-node-id="20:195" data-name="Col 3">
            <p className="[word-break:break-word] absolute font-bold inset-[93.73%_30.06%_5.71%_51.39%] leading-[25px] not-italic text-[20px] text-white" data-node-id="20:196" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
              Оставьте заявку и мы подберем для Вас идеальную квартиру
            </p>
            <div className="absolute contents inset-[95.23%_30.89%_4.02%_51.39%]" data-node-id="20:197" data-name="Email Input Field">
              <div className="absolute bg-white inset-[95.23%_30.89%_4.02%_51.39%] opacity-20 rounded-[8px]" data-node-id="20:198" data-name="Input Field BG" />
              <div className="absolute inset-[95.44%_31.73%_4.23%_67.02%]" data-node-id="20:199" data-name="Essential Icons / send">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEssentialIconsSend} />
              </div>
              <p className="[word-break:break-word] absolute font-normal inset-[95.4%_38.88%_4.15%_52.22%] leading-[24px] not-italic text-[#d9dbe1] text-[14px]" data-node-id="20:201" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
                Телефон
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-bold h-[73px] leading-[45px] left-[98px] not-italic text-[#ff5722] text-[40px] top-[6237px] w-[294px]" data-node-id="22:7">
        КОНТАКТЫ
      </p>
      <div className="[word-break:break-word] absolute font-medium h-[114px] leading-[0] left-[calc(16.67%+164px)] not-italic text-[0px] text-white top-[6189px] w-[245px] whitespace-pre-wrap" data-node-id="22:8" style={{ fontFeatureSettings: '"salt" 1, "liga" 0' }}>
        <p className="font-bold leading-[25px] mb-0 text-[20px]">Отдел продаж</p>
        <p className="leading-[20px] mb-0 text-[20px]">​</p>
        <p className="leading-[20px] mb-0 text-[16px]">г. Алматы, ул. Тимирязева, 37</p>
        <p className="leading-[20px] mb-0 text-[16px]">Пн-Пт 10:00-20:00</p>
        <p className="leading-[20px] mb-0 text-[16px]">Сб-Вс 10:00-19:00</p>
        <p className="leading-[20px] mb-0 text-[16px]">​</p>
        <p className="leading-[20px] mb-0 text-[16px]">г. Алматы, ул. Айманова, 120</p>
        <p className="leading-[20px] mb-0 text-[16px]">Пн-Пт 10:00-20:00</p>
        <p className="leading-[20px] mb-0 text-[16px]">Сб-Вс 10:00-19:00</p>
        <p className="leading-[20px] mb-0 text-[16px]">​</p>
        <p className="leading-[20px] mb-0 text-[16px]">г. Алматы, ул. Навои, 9\1</p>
        <p className="leading-[20px] mb-0 text-[16px]">Пн-Пт 10:00-20:00</p>
        <p className="leading-[20px] mb-0 text-[16px]">Сб-Вс 10:00-19:00</p>
        <p className="leading-[20px] mb-0 text-[16px]">​</p>
        <p className="leading-[20px] mb-0 text-[16px]">г. Алматы, ул. Жандосова, 94б</p>
        <p className="leading-[20px] mb-0 text-[16px]">Пн-Пт 10:00-20:00</p>
        <p className="leading-[20px] text-[16px]">Сб-Вс 10:00-19:00</p>
      </div>
      <div className="absolute contents inset-[93.73%_9.93%_5.54%_77.22%]" data-node-id="23:7">
        <div className="[word-break:break-word] absolute font-bold inset-[93.73%_9.93%_5.54%_77.22%] leading-[0] not-italic text-[20px] text-white whitespace-nowrap" data-node-id="23:10">
          <p className="leading-[normal] mb-0 whitespace-pre">{`Мы в социальных `}</p>
          <p className="leading-[normal] whitespace-pre">сетях</p>
        </div>
      </div>
      <div className="absolute contents left-[calc(75%+32px)] top-[6274px]" data-node-id="23:11">
        <p className="[word-break:break-word] absolute font-normal leading-[normal] left-[calc(83.33%-33px)] not-italic text-[16px] text-white top-[6275px] whitespace-nowrap" data-node-id="23:12">{`ramspromokaz `}</p>
        <p className="[word-break:break-word] absolute font-normal leading-[normal] left-[calc(83.33%-33px)] not-italic text-[16px] text-white top-[6317px] whitespace-nowrap" data-node-id="23:13">{`ramspromokaz `}</p>
        <p className="[word-break:break-word] absolute font-normal leading-[normal] left-[calc(83.33%-32px)] not-italic text-[16px] text-white top-[6359px] whitespace-nowrap" data-node-id="23:14">
          rams_qazaqstan
        </p>
        <div className="[word-break:break-word] absolute font-normal h-[22px] leading-[0] left-[calc(83.33%-33px)] not-italic text-[16px] text-white top-[6402px] w-[138px]" data-node-id="23:15">
          <p className="leading-[normal] mb-0">Rams Qazaqstan</p>
          <p className="leading-[normal]">​</p>
        </div>
        <div className="absolute contents inset-[96.3%_21.15%_3.34%_77.22%]" data-node-id="23:16" data-name="010 instagram 1">
          <div className="absolute contents inset-[96.3%_21.15%_3.34%_77.22%]" data-node-id="23:17" data-name="Group 42 1">
            <div className="absolute inset-[96.3%_21.15%_3.34%_77.22%]" data-node-id="23:18" data-name="Group 41 1">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup411} />
            </div>
          </div>
          <div className="absolute contents inset-[96.39%_21.56%_3.43%_77.63%]" data-node-id="23:20" data-name="Group 44 1">
            <div className="absolute inset-[96.39%_21.56%_3.43%_77.63%]" data-node-id="23:21" data-name="Group 43 1">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup431} />
            </div>
          </div>
          <div className="absolute contents inset-[96.37%_21.47%_3.6%_78.42%]" data-node-id="23:23" data-name="Group 46 1">
            <div className="absolute inset-[96.37%_21.47%_3.6%_78.42%]" data-node-id="23:24" data-name="Group 45 1">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup451} />
            </div>
          </div>
        </div>
        <div className="absolute contents inset-[95.7%_21.05%_3.98%_77.22%]" data-node-id="23:26" data-name="001 twitter black shape 1">
          <div className="absolute inset-[95.7%_21.05%_3.98%_77.22%]" data-node-id="23:27" data-name="Group 38 1">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup381} />
          </div>
        </div>
        <Videocam24Px />
        <div className="absolute contents inset-[95.02%_21.56%_4.64%_77.71%]" data-node-id="23:33" data-name="2 1">
          <div className="absolute contents inset-[95.02%_21.56%_4.64%_77.71%]" data-node-id="23:34" data-name="002 facebook letter logo 1">
            <div className="absolute inset-[95.02%_21.56%_4.64%_77.71%]" data-node-id="23:35" data-name="Group 39 1">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup391} />
            </div>
          </div>
        </div>
      </div>
    <button className="absolute left-[1219px] top-[96px] w-[123px] h-[37px]" aria-label="Заказать звонок" onClick={()=>jump(4570)} />
    </div>
    );
}
