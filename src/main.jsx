import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import homeIcon from './assets/Nav Icons/Home.png'
import aboutIcon from './assets/Nav Icons/About.png'
import contactIcon from './assets/Nav Icons/Contact.png'
import projectsIcon from './assets/Nav Icons/Projects.png'
import skillsIcon from './assets/Nav Icons/Skills.png'
import blogIcon from './assets/Nav Icons/Blog.png'
import cloverKingdomVideo from './assets/Clover Kingdom.mp4'
import zenitsuVideo from './assets/zenitsu.mp4'
import konohaVideo from './assets/KonohaGakure.mp4'
import narutoVideo from './assets/Naruto.mp4'
import gojoVideo from './assets/Gojo.mp4'

const imageAssets = [
  homeIcon,
  aboutIcon,
  contactIcon,
  projectsIcon,
  skillsIcon,
  blogIcon,
  'https://avatars.githubusercontent.com/u/144062193?v=4',
]

const videoAssets = [
  cloverKingdomVideo,
  zenitsuVideo,
  konohaVideo,
  narutoVideo,
  gojoVideo,
]

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = resolve
    image.onerror = () => reject(new Error(`Unable to load image: ${src}`))
    image.src = src
  })
}

function loadVideo(src) {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video')
    video.onloadeddata = resolve
    video.onerror = () => reject(new Error(`Unable to load video: ${src}`))
    video.preload = 'auto'
    video.src = src
    video.load()
  })
}

async function loadAssets() {
  await Promise.all([
    ...imageAssets.map(loadImage),
    ...videoAssets.map(loadVideo),
  ])
}

function renderApp() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}

function renderLoadingState(message, isError = false) {
  const root = document.getElementById('root')
  const screen = document.createElement('main')
  screen.className = `startup-state${isError ? ' startup-state--error' : ''}`
  screen.setAttribute('aria-live', isError ? 'assertive' : 'polite')

  const glow = document.createElement('div')
  glow.className = 'startup-glow'
  glow.setAttribute('aria-hidden', 'true')

  const card = document.createElement('section')
  card.className = 'startup-card'

  const mark = document.createElement('div')
  mark.className = 'startup-mark'
  mark.setAttribute('aria-hidden', 'true')
  mark.textContent = 'A'

  const eyebrow = document.createElement('p')
  eyebrow.className = 'startup-eyebrow'
  eyebrow.textContent = 'Abdulgafar Abdurrasheed · Portfolio'

  const heading = document.createElement('h1')
  heading.textContent = isError ? 'A few things got lost.' : 'Getting things ready.'

  const detail = document.createElement('p')
  detail.className = 'startup-message'
  detail.textContent = message

  card.append(mark, eyebrow, heading, detail)

  if (isError) {
    const retry = document.createElement('button')
    retry.className = 'startup-retry'
    retry.type = 'button'
    retry.textContent = 'Try again'
    retry.addEventListener('click', () => window.location.reload())
    card.append(retry)
  } else {
    const progress = document.createElement('div')
    progress.className = 'startup-progress'
    progress.setAttribute('role', 'progressbar')
    progress.setAttribute('aria-label', 'Loading portfolio assets')
    progress.setAttribute('aria-valuemin', '0')
    progress.setAttribute('aria-valuemax', '100')
    const progressTrack = document.createElement('span')
    progressTrack.setAttribute('aria-hidden', 'true')
    progress.append(progressTrack)

    const footnote = document.createElement('p')
    footnote.className = 'startup-footnote'
    footnote.textContent = 'This usually takes just a moment.'
    card.append(progress, footnote)
  }

  screen.append(glow, card)
  root.replaceChildren(screen)
}

renderLoadingState('Preparing the visuals and media for the site.')

loadAssets()
  .then(renderApp)
  .catch((error) => {
    console.error(error)
    renderLoadingState('Some portfolio images or videos could not be reached. Check your connection, then retry.', true)
  })
