import { useEffect, useRef, useState } from "react";

export default function Chat() {
  const [view, setView] = useState('main');
  const [soon, setSoon] = useState(false);
  const [title, setTitle] = useState('2025/2026');
  const [study, setStudy] = useState(false);

  
  useEffect(()=>{

  },[]);
  

  return (
    <div className="flex flex-col h-screen text-white">
      {/* Chat Header */}
      <header className="sticky top-0 bg-c1 shadow py-2 px-4  flex justify-between items-center">
        <button
            onClick={()=>{setView('main')}}
            className="bg-c2 px-4 py-2 rounded hover:bg-red-600 transition"
        >
          <i className="fa-solid fa-house"></i>
        </button>
        
        <div className="flex items-center space-x-4">
          <span className="">{title}</span>
        </div>
        <h1 className="text-xl font-bold">2BAC</h1>
      </header>
      {/* Main Chat Area */}
      <main className="flex-1 overflow-hidde">
      {view == 'main' && <Fields
        setView={setView}
        setSoon={setSoon}
        setTitle={setTitle}
        />}
      {view == 'math' && <Math setView={setView} setStudy={setStudy}/>}
      {view == 'physique' && <Physique setView={setView} setStudy={setStudy}/>}
      {view == 'svt' && <Svt setView={setView} setStudy={setStudy}/>}
      </main>
      {soon && <Soon setSoon={setSoon}/>}
      {study && <CoursQcm setStudy={setStudy}/>}
    </div>
  );
}


const Fields = ({setView, setSoon, setTitle}) => {
  const [field, setField] = useState(localStorage.getItem('field') || '');
  
  useEffect(()=>{
    localStorage.setItem('field',field);
    setTitle(field.toLocaleUpperCase());
  },[field]);

  const data = {
    fields:[
      { abr: '', name: 'Choisis une filière' },
      { abr: 'SMA', name: 'Sciences Mathématiques A' },
      { abr: 'SMB', name: 'Sciences Mathématiques B' },
      { abr: 'SPC', name: 'Sciences Physiques et Chimiques' },
      { abr: 'SVT', name: 'Sciences de la Vie et de la Terre' },
      { abr: 'SA',  name: 'Sciences Agronomiques' },
      { abr: 'SEG', name: 'Sciences Économiques et Gestion' },
      { abr: 'STE', name: 'Sciences et Technologies Électriques' },
      { abr: 'STM', name: 'Sciences et Technologies Mécaniques' },
    ],
    matieres:[
      {name: 'Math', reday:true , img_url: "https://i.postimg.cc/BtLv1ZBg/360-F-461650383-v-OTk-Fx-YQ2-T2kvuymie-HDHb-IWjghy-L3-DY.jpg"},
      {name: 'Physique', reday:false, img_url: "https://i.postimg.cc/0yZwRjH6/360-F-214567514-h-Gb-TMUq06p-JIGKi-XA248l43-E3h-U9-Q08x.jpg"},
      {name: 'SVT', reday:false, img_url: "https://i.postimg.cc/bwFw9tBR/Spe-cialite-SVT.jpg"},
    ]
  }
  return (<>
    <div className="bg-c1 mt-20 rounded m-2 p-2 font-[Quicksand]">
      <div className="text-center mb-2">
        <p className="text-lg">Baccalauréat Marocain Scientifique</p>
        <p className="text-sm">préparation + QCM</p>
      </div>
      <select className="block bg-c2  m-auto text-center text-lg font-bold py-1"  value={field} name="" id="" onChange={(e) =>{setField(e.target.value)}}>
        {data.fields.map( (f) => {
        return <option key={f.abr} value={f.abr}>{f.name}</option>
      })}
      </select>
      <div className={`${field || 'pointer-events-none opacity-25'} flex flex-col gap-6 p-4 text-md font-bold`}>
        {data.matieres.map((m)=> {
          return <button key={m.name}
            className="flex-1"
            onClick={()=>{
              m.reday?
              setView(m.name.toLocaleLowerCase()):
              setSoon(m.name.toLocaleLowerCase());
              localStorage.setItem('matiere',m.name);
              }}>
                <div className="w-full bg-c2 flex items-center justify-between rounded-full border-[2px] border-black shadow-md">
                  <img className="h-16 w-16 rounded-full border-[2px] -translate-x-1 border-black"
                  src={m.img_url}
                  alt={m.name} />
                  <p className="text-xl w-full">{m.name}</p>
                </div>
          </button>
        })}
      </div>
    </div>
  </>);
}

const Math = ({setStudy}) => {
  const lessons = {
    math:[
      "Limites et continuité",
      "Suites numériques",
      "Dérivation et étude des fonctions",
      "Fonctions logarithmiques",
      "Fonctions exponentielles",
      "Nombres complexes",
      "Calcul intégral",
      "Équations différentielles",
      "Arithmétique dans ℤ",
      "Structures algébriques",
      "Espaces vectoriels",
      "Calcul de probabilités"
    ],
    svt:[],
    physique:[],
  }
  return <div className="bg-c1 p-2 pt-4 flex flex-col gap-2">
    {lessons.math.map((l,i)=> {
      return <button key={i+1}
        className="flex-1"
        onClick={()=>{setStudy(true) ;localStorage.setItem('cours',l);
          /*m.reday?
          setView(m.name.toLocaleLowerCase()):
          setSoon(m.name.toLocaleLowerCase())*/
          }}>
            <div className="w-full bg-c2 flex items-center justify-between rounded-full border-[2px] border-black shadow-md">
              <p className="rounded-full border-[2px] border-black px-4 py-2"
              >{i+1}</p>
              <p className="text-xl w-full">{l}</p>
            </div>
      </button>
    })}
    <div className="h-[200px] inline-block text-center align-middle">
      ADS
    </div>
  </div>
}

const Physique = () => {
  return <div className="bg-c1 fixed top-0 bottom-0 left-0 right-0 z-30">
    study
  </div>
}

const Svt = ({setView}) => {
  useEffect(()=>{
  },[])
  return <div>
  </div>
}

const Soon = ({setSoon}) => {
  return <div className="z-20 fixed top-0 bottom-0 bg-black/90">
    <div className="bg-c1 top-1/3 text-center mt-[20%] m-2 px-4 py-2 rounded">
      <div className="text-lg font-bold">Fonctionnalité en Cours de Développement... 🚀</div>
      <div>Cette fonctionnalité est actuellement en développement et sera lancée très prochainement. Nous avons hâte de vous la présenter ! Merci pour votre compréhension.
      </div>
      <div className="bg-c2 text-white font-bold rounded mt-2 cursor-pointer" onClick={()=>{setSoon(false)}}>Fermer</div>
    </div>
  </div>
}


//filere matière cours => 
        //subject 
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const CoursQcm = ({setStudy}) => { 
  const title = '4';
  const [mode, setMode] = useState('Cours');
  const pdfViewer = useRef();
  const path = `/${localStorage.field}/${localStorage.matiere}/${localStorage.cours}`
  useEffect(()=>{
    fetch("http://127.0.0.1:5500/Limites%20et%20continuit%C3%A9/Limites.html")
    .then((res)=> res.text())
    .then((data)=>{
      console.log('fteched',data);
    })
  },[]);
  /*
  useEffect(() => {
    if (window.MathJax) {
      window.MathJax.typesetPromise();
    }
  }, []);//ad latex var text
  */
  return <div className="z-20 fixed inset-0 overflow-y-auto bg-black/80 overflow">
    <header className="sticky top-0 bg-c1 shadow py-2 px-4  flex justify-between items-center">
        <button
            onClick={()=>{setStudy(false)}}
            className="bg-c2 px-4 py-2 rounded hover:bg-red-600 transition"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        
        <div className="flex items-center space-x-6 bg-white/40 px-8 py-1 rounded">
          {['Cours','QCM'].map((m)=>{
            return <button key={m}
            className={`${mode!=m?'ring-1 ring-white bg-c2':'bg-red-400'} p-0 rounded p-1`}
            onClick={()=>{setMode(m)}}>
              {m}
            </button>
          })}
        </div>
        <h1 className="text-xl font-bold">2BAC</h1>
      </header>
      <div className="border-2 border-red-600 bg-c1">
        <iframe src="http://127.0.0.1:5500/Limites%20et%20continuit%C3%A9/Limites.html" className="w-full h-[100vh] pb-10 hidden"></iframe>
        <p className="text-xl text-center bg-c2 font-serif">Suites numériques</p>
        {path}
        <div style={{ padding: 24 }}>
          <p>Inline: <InlineMath math={'E = mc^2'} /></p>
          <div>
            <BlockMath math={'\\int_0^\\infty e^{-x^2}dx = \\frac{\\sqrt{\\pi}}{2}'} />
          </div>
          <div>
            Soit <InlineMath math={'f'}/> une fonction définie sur un intervalle pointé de centre <InlineMath math={'a'}/> et <InlineMath math={'l'}/> un réel. la fonction <InlineMath math={'f'}/> tend vers <InlineMath math={'l'}/> quand <InlineMath math={'x'}/> tend vers <InlineMath math={'a'}/> et on écrit <InlineMath math={'\\forall x'}/>
          </div>  
        </div>
        <i className="fa-solid fa-spinner fa-spin-pulse"></i>
      </div>
  </div>
}




function LimiteFonction() {
  return (
    <div className="p-4 space-y-6 text-black">
      {/* Titre */}
      <h1 className="text-2xl font-bold text-center">Limite d’une fonction</h1>
      {/* Définition */}
      <div className="bg-gray-50 p-3 rounded-xl shadow">
        <h3 className="font-bold">Définition :</h3>
        <p>
          Soit <InlineMath math="f : I \to \mathbb{R}" /> une fonction définie sur un
          intervalle <InlineMath math="I" /> et soit <InlineMath math="a \in I" />.
          On dit que <InlineMath math="f(x)" /> a pour limite <InlineMath math="L" /> 
          quand <InlineMath math="x \to a" /> si :
        </p>
        <BlockMath math="\forall \varepsilon > 0, \ \exists \eta > 0 \ : \ 0 < |x-a| < \eta \implies |f(x)-L| < \varepsilon" />
        
      </div>

      {/* Notations */}
      <div className="bg-gray-50 p-3 rounded-xl shadow">
        <h3 className="font-bold">Notations :</h3>
        <p>
          On écrit : <InlineMath math="\lim_{x \to a} f(x) = L" /> ou encore{" "}
          <InlineMath math="f(x) \to L \quad (x \to a)" />.
        </p>
      </div>

      {/* Exemple */}
      <div className="bg-gray-50 p-3 rounded-xl shadow">
        <h3 className="font-bold">Exemple :</h3>
        <p>
          Montrons que : <InlineMath math="\lim_{x \to 2} (3x+1) = 7" />.
        </p>
        <p>
          Soit <InlineMath math="\varepsilon > 0" />. On choisit{" "}
          <InlineMath math="\eta = \varepsilon / 3" />.  
          Alors, si <InlineMath math="0 < |x-2| < \eta" /> :
        </p>
        <BlockMath math="| (3x+1) - 7 | = |3x - 6| = 3|x-2| < 3\eta = \varepsilon" />
      </div>
    </div>
  );
}
