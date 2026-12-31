import React, { useEffect, useRef, useState } from 'react'
import {
  Sun, Sunset, Moon, CloudRain, Heart, Stars, Camera, Mail,
  Music2, VolumeX, Sparkles, Menu, X, ArrowRight, Send,
  Infinity as InfinityIcon, Orbit
} from 'lucide-react'

const pages = [
  { id:'home', label:'Home', icon:Stars },
  { id:'sunrise', label:'Sunrise', icon:Sun },
  { id:'sunset', label:'Sunset', icon:Sunset },
  { id:'moon', label:'Moon & Space', icon:Moon },
  { id:'rain', label:'Rainy Day', icon:CloudRain },
  { id:'memory', label:'Our Memory', icon:Camera },
  { id:'universe', label:'Our Universe', icon:Orbit },
  { id:'letters', label:'Love Letters', icon:Mail },
  { id:'wish', label:'Wish Under Stars', icon:Sparkles },
]

const messages = [
  { category:'Romantic ❤️', text:'You are my favourite part of every day, even when we are miles apart. ♡' },
  { category:'Romantic ❤️', text:'If I could send you one thing through this screen, it would be a hug that lasts forever.' },
  { category:'Romantic ❤️', text:'Somehow, your name makes an ordinary notification feel magical.' },
  { category:'Romantic ❤️', text:"I don't need a perfect day; a little time with you is enough." },
  { category:'Romantic ❤️', text:'My favourite place is wherever our conversation takes me.' },
  { category:'Romantic ❤️', text:'You are the softest thought in the middle of my busiest day.' },
  { category:'Romantic ❤️', text:'Every time we talk, my world gets a little brighter.' },
  { category:'Romantic ❤️', text:'If stars could write letters, every one would spell your name.' },
  { category:'Romantic ❤️', text:'You make distance feel smaller and hope feel bigger.' },
  { category:'Romantic ❤️', text:'I would choose your hello in a thousand different timelines.' },
  { category:'Romantic ❤️', text:'You are not just a chapter; you are the plot twist I adore.' },
  { category:'Romantic ❤️', text:'My heart has a favourite notification, and it is yours.' },
  { category:'Romantic ❤️', text:'Even a quiet moment feels special when I get to share it with you.' },
  { category:'Romantic ❤️', text:'I hope you always feel cherished, appreciated, and wonderfully loved.' },
  { category:'Romantic ❤️', text:"One day, let's watch a sunset together and remember this little beginning." },
  { category:'Cute 🥰', text:'Reminder: you are ridiculously adorable. This is an official announcement.' },
  { category:'Cute 🥰', text:'Sending you one pocket-sized hug and a thousand tiny kisses. ♡' },
  { category:'Cute 🥰', text:'If smiling was a competition, you would win just by saying hi.' },
  { category:'Cute 🥰', text:'You deserve snacks, naps, compliments, and unlimited forehead kisses.' },
  { category:'Cute 🥰', text:'I hope something cute happens to you today. Like me texting you. 😌' },
  { category:'Cute 🥰', text:'You are my favourite reason to check my phone.' },
  { category:'Cute 🥰', text:'If you were a star, I would still call you my sunshine.' },
  { category:'Cute 🥰', text:'Please accept this invisible flower: 🌷 and this very visible smile: 😊' },
  { category:'Cute 🥰', text:'You + me + silly conversations = a pretty perfect formula.' },
  { category:'Cute 🥰', text:'Tiny reminder: drink water, take a breath, and keep being you.' },
  { category:'Missing You 🥺', text:'If you miss me, look at the moon. We can share that little view.' },
  { category:'Missing You 🥺', text:'I wish I could turn this message into a warm, real-life hug.' },
  { category:'Missing You 🥺', text:"The chat feels quiet when your name isn't lighting it up." },
  { category:'Missing You 🥺', text:'Until we can share the same place, let this note sit beside you.' },
  { category:'Missing You 🥺', text:'I hope the distance is gentle with us today.' },
  { category:'Missing You 🥺', text:'If I could fast-forward one thing, it would be the wait for our first hello in person.' },
  { category:'Missing You 🥺', text:'Close your eyes for a second: imagine me cheering you on from nearby.' },
  { category:'Missing You 🥺', text:'Some days I just want to tell you everything while sitting beside you.' },
  { category:'Missing You 🥺', text:"Sending a little 'I wish you were here' across the miles." },
  { category:'Missing You 🥺', text:'Even when we are busy, you still cross my mind.' },
  { category:'Emotional 💗', text:'Thank you for letting me be a small part of your world.' },
  { category:'Emotional 💗', text:'I hope you never have to pretend to be okay around me.' },
  { category:'Emotional 💗', text:'Your feelings matter, even the ones you struggle to put into words.' },
  { category:'Emotional 💗', text:'I am grateful for the trust we build one conversation at a time.' },
  { category:'Emotional 💗', text:"You don't have to be perfect to be precious to someone." },
  { category:'Emotional 💗', text:'May you always find a safe place to rest your heart.' },
  { category:'Emotional 💗', text:'I hope you see in yourself even a little of the beauty I see in you.' },
  { category:'Emotional 💗', text:'Thank you for every laugh, every honest word, and every little moment.' },
  { category:'Emotional 💗', text:'Whatever today feels like, you deserve kindness—including from yourself.' },
  { category:'Emotional 💗', text:'Our story is still being written, and every sincere page matters.' },
  { category:'Forever ♾️', text:"No countdown can measure what 'puri zindagi' means to me. ♾️" },
  { category:'Forever ♾️', text:"Let's keep choosing honesty, patience, laughter, and care." },
  { category:'Forever ♾️', text:'One day at a time, one memory at a time, one beautiful story.' },
  { category:'Forever ♾️', text:'May our little universe always have room for dreams and new beginnings.' },
  { category:'Forever ♾️', text:'Different screens, same sky—and a hope for all the tomorrows.' }
]

function StarsLayer() {
  return (
    <div className="stars-layer" aria-hidden="true">
      {Array.from({length:75},(_,i)=>(
        <i key={i} style={{
          left:`${(i*37)%100}%`,
          top:`${(i*61)%100}%`,
          animationDelay:`${(i%9)*.4}s`,
          opacity:.25+(i%7)/10
        }}/>
      ))}
    </div>
  )
}

function Couple({ small=false }) {
  return (
    <div className={`couple ${small?'small':''}`} aria-label="Illustration of two people sitting together">
      <div className="person boy"><span className="head"/><span className="body"/></div>
      <div className="person girl"><span className="head"/><span className="hair"/><span className="body"/></div>
      <div className="ground"/>
    </div>
  )
}

function Scene({ type='night', title, subtitle, quote, children }) {
  return (
    <section className={`scene scene-${type}`}>
      <StarsLayer/>
      <div className="scene-orb"/>
      <div className="scene-horizon"/>
      <div className="scene-content">
        <span className="eyebrow"><Sparkles size={14}/> A little moment in our universe</span>
        <h1>{title}</h1>
        <p className="scene-sub">{subtitle}</p>
        <Couple/>
        <blockquote>{quote}</blockquote>
        {children}
      </div>
    </section>
  )
}

function SunriseScene({ go }) {
  return (
    <section className="sunrise-world">
      <StarsLayer/>
      <div className="sunrise-sky-glow"/>
      <div className="sunrise-sun"/>
      <div className="sunrise-cloud cloud-one"/>
      <div className="sunrise-cloud cloud-two"/>
      <div className="sunrise-cloud cloud-three"/>
      <div className="sunrise-birds" aria-hidden="true">
        <span>⌁</span><span>⌁</span><span>⌁</span>
      </div>
      <div className="sunrise-hill hill-back"/>
      <div className="sunrise-hill hill-front"/>
      <div className="sunrise-particles" aria-hidden="true">
        <i>✦</i><i>✧</i><i>♡</i><i>✦</i><i>✧</i><i>♡</i>
      </div>
      <div className="sunrise-copy">
        <span className="eyebrow"><Sparkles size={14}/> OUR FIRST SUNRISE</span>
        <h1>A New Day,<br/><em>With You.</em></h1>
        <p className="sunrise-subtitle">A BEAUTIFUL BEGINNING · JUST FOR US</p>
        <p className="sunrise-quote">
          Every sunrise feels beautiful, because I imagine watching it with you. ♡
        </p>
        <button className="primary-btn" onClick={()=>go('letters')}>
          A little morning note <ArrowRight size={17}/>
        </button>
      </div>
      <div className="sunrise-anime-couple" aria-hidden="true">
        <svg viewBox="0 0 600 340" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="300" cy="316" rx="245" ry="18" fill="#34233b" opacity=".3"/>
          <path d="M165 270 Q130 285 115 316 L260 316 Q247 283 220 270Z" fill="#202139"/>
          <path d="M185 194 Q145 210 145 275 L240 275 Q242 215 215 194Z" fill="#20233d"/>
          <path d="M157 225 Q120 235 112 270 L151 278 Q166 251 181 247Z" fill="#20233d"/>
          <path d="M172 181 Q155 160 164 124 Q170 91 202 91 Q237 94 240 130 Q243 164 219 187Z" fill="#e7a77f"/>
          <path d="M158 145 Q147 101 180 78 Q211 54 244 90 L250 137 Q227 116 213 105 Q190 133 158 145Z" fill="#211b2b"/>
          <path d="M158 139 Q148 183 180 195 L174 151Z" fill="#211b2b"/>
          <path d="M375 270 Q345 285 338 316 L490 316 Q475 282 433 270Z" fill="#302039"/>
          <path d="M370 194 Q335 212 342 275 L443 275 Q451 215 410 194Z" fill="#49304d"/>
          <path d="M365 220 Q330 235 322 267 L351 279 Q370 250 386 245Z" fill="#49304d"/>
          <path d="M366 180 Q340 145 352 112 Q362 78 397 82 Q435 83 441 125 Q444 162 417 190Z" fill="#f0b58e"/>
          <path d="M347 144 Q336 90 373 65 Q414 43 449 88 Q464 113 443 172 Q435 126 410 104 Q387 133 347 144Z" fill="#352035"/>
          <path d="M441 110 Q470 145 452 225 L428 242 Q442 173 414 135Z" fill="#352035"/>
          <path d="M354 115 Q337 166 363 218 L377 226 Q361 162 389 119Z" fill="#352035"/>
          <path d="M145 275 Q110 286 90 306 Q87 319 115 320 L250 320 Q264 305 231 292 L198 275Z" fill="#171b32"/>
          <path d="M345 275 Q320 291 333 307 L470 320 Q498 319 489 306 Q455 284 421 275Z" fill="#35233c"/>
          <path d="M177 91 Q198 72 224 91" stroke="#69506a" strokeWidth="4" fill="none" strokeLinecap="round"/>
          <path d="M369 83 Q397 58 427 91" stroke="#896080" strokeWidth="4" fill="none" strokeLinecap="round"/>
          <path d="M244 247 Q275 261 294 248 Q306 239 318 249 Q331 261 351 246" fill="none" stroke="#e7a77f" strokeWidth="12" strokeLinecap="round"/>
          <path d="M294 249 Q301 235 310 249" stroke="#f5c4b0" strokeWidth="5" fill="none"/>
        </svg>
      </div>
      <div className="sunrise-bottom-caption">
        TWO HEARTS · ONE SKY · ENDLESS TOMORROWS ♡
      </div>
    </section>
  )
}

export default function App() {
  const [page,setPage]=useState('home')
  const [mobileOpen,setMobileOpen]=useState(false)
  const [music,setMusic]=useState(false)
  const [musicError,setMusicError]=useState('')
  const audioRef=useRef(null)

  const [jarIndex,setJarIndex]=useState(-1)
  const [drawn,setDrawn]=useState([])
  const [showMissYou,setShowMissYou]=useState(false)
  const [wish,setWish]=useState('')
  const [wishSent,setWishSent]=useState(false)

  const [memoryPhotos,setMemoryPhotos]=useState(()=>{
    try {
      return JSON.parse(localStorage.getItem('ourMemoryPhotos') || '[]')
    } catch {
      return []
    }
  })
  const [activeMemoryPhoto,setActiveMemoryPhoto]=useState(null)
  const [memoryError,setMemoryError]=useState('')

  useEffect(()=>{
    document.title='Pgl Admi 🥰 × Sweetheart 😊 | Our Little Universe'
  },[])

  useEffect(()=>{
    try {
      localStorage.setItem('ourMemoryPhotos',JSON.stringify(memoryPhotos))
    } catch {
      setMemoryError('Storage is full. Please remove a photo and try again.')
    }
  },[memoryPhotos])

  const toggleMusic=async()=>{
    const audio=audioRef.current
    if(!audio) return

    if(audio.paused){
      setMusicError('')
      try {
        await audio.play()
        setMusic(true)
      } catch {
        setMusic(false)
        setMusicError('Music could not play. Please check that love-music.mp3 is uploaded correctly.')
      }
    } else {
      audio.pause()
      setMusic(false)
      setMusicError('')
    }
  }

  const go=(id)=>{
    setPage(id)
    setMobileOpen(false)
    window.scrollTo({top:0,behavior:'smooth'})
  }

  const handleMemoryUpload=(event)=>{
    const selected=Array.from(event.target.files || [])
      .filter(file=>file.type.startsWith('image/'))
      .slice(0,6-memoryPhotos.length)

    if(!selected.length) {
      event.target.value=''
      return
    }

    setMemoryError('')

    Promise.all(selected.map(file=>new Promise(resolve=>{
      const reader=new FileReader()

      reader.onload=()=>{
        const image=new Image()

        image.onload=()=>{
          const maxSize=1000
          const scale=Math.min(1,maxSize/Math.max(image.width,image.height))
          const canvas=document.createElement('canvas')

          canvas.width=Math.round(image.width*scale)
          canvas.height=Math.round(image.height*scale)

          const context=canvas.getContext('2d')
          context.drawImage(image,0,0,canvas.width,canvas.height)

          resolve(canvas.toDataURL('image/jpeg',0.72))
        }

        image.onerror=()=>resolve(null)
        image.src=reader.result
      }

      reader.onerror=()=>resolve(null)
      reader.readAsDataURL(file)
    }))).then(results=>{
      setMemoryPhotos(previous=>[...previous,...results.filter(Boolean)].slice(0,6))
    })

    event.target.value=''
  }

  const removeMemoryPhoto=(index)=>{
    setMemoryPhotos(previous=>previous.filter((_,photoIndex)=>photoIndex!==index))
    setActiveMemoryPhoto(null)
    setMemoryError('')
  }

  const drawLetter=()=>{
    let remaining=messages.map((_,i)=>i).filter(i=>!drawn.includes(i))

    if(remaining.length===0){
      remaining=messages.map((_,i)=>i)
      setDrawn([])
    }

    const chosen=remaining[Math.floor(Math.random()*remaining.length)]
    setJarIndex(chosen)
    setDrawn(prev=>prev.length===messages.length-1?[]:[...prev,chosen])
  }

  return (
    <div className="app">

      {/* BACKGROUND MUSIC */}
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}music/love-music.mp3`}
        loop
        preload="none"
        onError={()=>{
          setMusic(false)
          setMusicError('Song file not found. Please check public/music/love-music.mp3')
        }}
      />

      <header className="topbar">
        <button className="brand" onClick={()=>go('home')}>
          <span className="brand-mark">♡</span>
          <span>OUR LITTLE <b>UNIVERSE</b></span>
        </button>

        <nav className={mobileOpen?'nav open':'nav'}>
          {pages.map(p=>(
            <button
              key={p.id}
              className={page===p.id?'nav-link active':'nav-link'}
              onClick={()=>go(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <button
            className="music-btn"
            onClick={toggleMusic}
            title={music?'Pause music':'Play Apna Bana Le'}
            aria-label={music?'Pause background music':'Play background music'}
          >
            <span className="music-dot"/>
            {music?<VolumeX size={16}/>:<Music2 size={16}/>}
            <span className="music-label">
              {music?'Music On':'Our Love Song'}
            </span>
          </button>

          <button className="menu-btn" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">
            {mobileOpen?<X/>:<Menu/>}
          </button>
        </div>
      </header>

      {musicError && (
        <div className="music-notice" role="alert">
          <Music2 size={15}/>
          {musicError}
          <button onClick={()=>setMusicError('')}>Close</button>
        </div>
      )}

      <main>
        {page==='home' && (
          <section className="hero">
            <StarsLayer/>
            <div className="hero-moon"/>
            <div className="hero-glow"/>
            <div className="hero-copy">
              <div className="newyear-pill"><Sparkles size={14}/> NEW YEAR • 2027</div>
              <p className="tiny-kicker">A universe made for two hearts</p>
              <h1>Pgl Admi <span>🥰</span><br/><em>&</em> Sweetheart <span>😊</span></h1>
              <p className="hero-desc">
                We may have met through a screen, but the smiles and memories are real. Here's a little world just for us.
              </p>
              <div className="hero-ctas">
                <button className="primary-btn" onClick={()=>go('memory')}>Enter our memories <ArrowRight size={17}/></button>
                <button className="ghost-btn" onClick={()=>go('universe')}>Explore our universe <Orbit size={17}/></button>
              </div>
              <div className="forever-line">
                <span/> DATE: PURI ZINDAGI <b>·</b> TIME: PURI ZINDAGI <InfinityIcon size={16}/>
              </div>
            </div>
            <div className="hero-couple">
              <Couple/>
              <div className="caption-chip">You & me, under one sky ♡</div>
            </div>
          </section>
        )}

        {page==='sunrise' && <SunriseScene go={go}/>}

        {page==='sunset' && (
          <Scene
            type="sunset"
            title="Stay For The Sunset"
            subtitle="SUNSET WORLD · GOLDEN HOUR"
            quote="If the sky could keep one colour forever, I would choose the colour of this moment with you."
          >
            <button className="primary-btn" onClick={()=>go('memory')}>
              Keep this moment <Heart size={17}/>
            </button>
          </Scene>
        )}

        {page==='moon' && (
          <Scene
            type="moon"
            title="Under The Same Moon"
            subtitle="MOON & SPACE · INFINITE LITTLE LIGHTS"
            quote="We may be far apart, but we can still look up at the same moon. 🌙"
          >
            <div className="planet-row">
              <span>✦ SATURN</span><span>✧ MILKY WAY</span><span>☾ MOONLIGHT</span>
            </div>
          </Scene>
        )}

        {page==='rain' && (
          <Scene
            type="rain"
            title="A Little Rainy Escape"
            subtitle="RAINY WORLD · LET THE WORLD SLOW DOWN"
            quote="Some days call for rain sounds, warm thoughts, and a person who makes you smile. ☔"
          >
            <div className="rain-drops">☂　·　☔　·　☂</div>
          </Scene>
        )}

        {page==='memory' && (
          <section className="content-page memory-page">
            <div className="page-heading memory-heading">
              <span className="eyebrow"><Heart size={14}/> OUR MEMORY</span>
              <h1>Our Beautiful <em>Memories.</em></h1>
              <p>Little moments, kept close to our hearts. ♡</p>
            </div>

            <div className="memory-gallery">
              {Array.from({length:6},(_,index)=>(
                <article className={`memory-photo-card memory-card-${index+1}`} key={index}>
                  <div className="memory-photo-frame">
                    {memoryPhotos[index] ? (
                      <>
                        <button
                          className="memory-photo-open"
                          onClick={()=>setActiveMemoryPhoto(memoryPhotos[index])}
                          aria-label={`Open memory photo ${index+1}`}
                        >
                          <img src={memoryPhotos[index]} alt={`Our memory ${index+1}`}/>
                        </button>
                        <button
                          className="memory-remove"
                          onClick={()=>removeMemoryPhoto(index)}
                          aria-label="Remove this photo"
                        >
                          ×
                        </button>
                      </>
                    ) : (
                      <label className="memory-empty" htmlFor="memory-photo-upload">
                        <span className="memory-add-icon">＋</span>
                        <span className="memory-empty-title">A little memory</span>
                        <small>ADD PHOTO</small>
                      </label>
                    )}
                  </div>
                  <div className="memory-photo-caption">
                    <span>♡</span> MEMORY {String(index+1).padStart(2,'0')}
                  </div>
                </article>
              ))}
            </div>

            <div className="memory-upload-area">
              <label className="primary-btn memory-upload-btn" htmlFor="memory-photo-upload">
                <Camera size={17}/> Add Photos
              </label>
              <input
                id="memory-photo-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={handleMemoryUpload}
                hidden
              />
              <p>{memoryPhotos.length} of 6 memories added</p>
              {memoryPhotos.length===6 && <small className="memory-limit">All six little memories are here. ♡</small>}
              {memoryError && <small className="memory-error">{memoryError}</small>}
            </div>

            <div className="memory-forever">
              <span>DATE</span>
              <strong>Puri Zindagi</strong>
              <i>♡</i>
              <span>TIME</span>
              <strong>Puri Zindagi</strong>
            </div>

            {activeMemoryPhoto && (
              <div className="memory-lightbox" onClick={()=>setActiveMemoryPhoto(null)}>
                <button
                  className="memory-lightbox-close"
                  onClick={()=>setActiveMemoryPhoto(null)}
                  aria-label="Close photo"
                >
                  ×
                </button>
                <img
                  src={activeMemoryPhoto}
                  alt="Our beautiful memory"
                  onClick={event=>event.stopPropagation()}
                />
              </div>
            )}
          </section>
        )}

        {page==='universe' && (
          <section className="content-page universe-page">
            <div className="page-heading">
              <span className="eyebrow"><Orbit size={14}/> OUR LITTLE UNIVERSE</span>
              <h1>Somewhere between <em>stars & dreams.</em></h1>
              <p>A tiny corner of the galaxy that belongs to this story.</p>
            </div>
            <div className="universe-card">
              <div className="orbit orbit-one"/>
              <div className="orbit orbit-two"/>
              <div className="universe-sun">♡</div>
              <button className="planet p1 star-secret" onClick={()=>window.alert("Our little secret: no matter how far apart we are, I am cheering for you. ♡")} aria-label="Open a secret star message">✦</button>
              <span className="planet p2">☾</span>
              <span className="planet p3">✧</span>
              <div className="universe-label">PGL ADMI <b>♡</b> SWEETHEART</div>
            </div>
            <p className="center-note">Two little lights, sharing one endless sky.</p>
          </section>
        )}

        {page==='letters' && (
          <section className="content-page letters-page">
            <div className="page-heading">
              <span className="eyebrow"><Mail size={14}/> LOVE LETTER JAR</span>
              <h1>A little note, <em>just for you.</em></h1>
              <p>Tap the jar for a little reminder. Every note appears once before the jar reshuffles.</p>
            </div>
            <button className="jar" onClick={drawLetter}>
              <span className="jar-lid"/>
              <span className="jar-glow">♡</span>
              <span className="jar-label">OPEN WHEN YOU MISS ME</span>
              <span className="jar-fireflies">✦　·　✧　·　✦</span>
            </button>
            {jarIndex>=0 && (
              <div className="revealed-note">
                <span className="memory-tag">{messages[jarIndex].category}</span>
                <p>“{messages[jarIndex].text}”</p>
                <small>{drawn.length===0?'All 50 notes opened · jar reshuffled':`${drawn.length} / 50 notes opened`}</small>
              </div>
            )}
            <button className="outline-btn miss-you-btn" onClick={()=>setShowMissYou(v=>!v)}>
              Open when you miss me ♡
            </button>
            {showMissYou && (
              <div className="revealed-note">
                “Take a breath, sweetheart. You are cared for, you are important, and you don't have to face every hard moment alone. Imagine the biggest warm hug from me. ♡”
              </div>
            )}
            <p className="center-note">50 little reminders, shuffled without repeats until every note has found you. 💌</p>
          </section>
        )}

        {page==='wish' && (
          <section className="content-page wish-page">
            <div className="page-heading">
              <span className="eyebrow"><Sparkles size={14}/> WISH UNDER THE STARS</span>
              <h1>Make a wish, <em>Sweetheart.</em></h1>
              <p>Write a wish and send it into our imaginary night sky.</p>
            </div>
            <div className="wish-box">
              <div className="wish-star">✦</div>
              <textarea
                value={wish}
                onChange={e=>{setWish(e.target.value);setWishSent(false)}}
                placeholder="If I could wish for one thing..."
                maxLength={220}
              />
              <button className="primary-btn" disabled={!wish.trim()} onClick={()=>setWishSent(true)}>
                Send my wish <Send size={16}/>
              </button>
              {wishSent && <p className="sent-message">Your wish is shining among the stars. ✨</p>}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
