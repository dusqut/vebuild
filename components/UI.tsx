'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface UIProps {
  onGraceSelect: (grace: string) => void
  selectedGrace: string | null
  onCloseInfo: () => void
}

const graceInfo = {
  aglaea: {
    title: 'Aglaea',
    description: 'She was venerated as the goddess of beauty, splendor, glory, magnificence, and adornment. She is the youngest of the Charites according to Hesiod. Aglaea is one of three daughters of Zeus and either the Oceanid Eurynome, or of Eunomia, the goddess of good order and lawful conduct.'
  },
  thalia: {
    title: 'Thalia', 
    description: 'Thalia, in Greek religion, one of the nine Muses, patron of comedy; also, according to the Greek poet Hesiod, a Grace (one of a group of goddesses of fertility). She is the mother of the Corybantes, celebrants of the Great Mother of the Gods, Cybele, the father being Apollo, a god related to music and dance. In her hands she carried the comic mask and the shepherd\'s staff.'
  },  euphrosyne: {
    title: 'Euphrosyne',
    description: 'Euphrosyne is a Goddess of Good Cheer, Joy and Mirth. Her name is the female version of a Greek word euphrosynos, which means "merriment". The Greek poet Pindar states that these goddesses were created to fill the world with pleasant moments and good will. Usually the Charites attended the goddess of beauty Aphrodite.'
  }
}

export default function UI({ onGraceSelect, selectedGrace, onCloseInfo }: UIProps) {
  const [isInfoOpen, setIsInfoOpen] = useState(false)

  return (
    <div className="ui-overlay">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1.9 }}        className="absolute top-0 left-0 right-0 p-4 md:p-6 flex justify-between items-center z-20"
      >
        <nav className="flex space-x-6 md:space-x-12 text-white text-xs md:text-sm tracking-wider font-light">
          <a href="#" className="hover:text-gray-300 transition-colors">ART</a>
          <a href="#" className="hover:text-gray-300 transition-colors">ABOUT</a>
          <a href="#" className="hover:text-gray-300 transition-colors">VISIT</a>
          <a href="#" className="hover:text-gray-300 transition-colors">SHOP</a>
          <a href="#" className="hover:text-gray-300 transition-colors">SEARCH</a>
        </nav>
        <button
          className="ui-element bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/20 transition-colors text-white"
          onClick={() => setIsInfoOpen(!isInfoOpen)}
        >
          Info
        </button>
      </motion.header>

      {/* Main Title Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 2 }}
        className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-end h-screen pb-20 text-center text-white z-10"
        style={{
          background: 'linear-gradient(0deg, rgba(5,5,5,1) 20%, rgba(5,5,5,0) 50%)'
        }}
      >        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-light italic tracking-wider mb-4">The</h2>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-light tracking-widest mb-8">THREE GRACES</h1>
          <div className="w-12 h-0.5 bg-white/70 mx-auto mb-8"></div>
        </div>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5, duration: 3.9 }}
          className="max-w-2xl text-sm leading-7 text-gray-300 font-light px-4"
        >
          Antonio Canova's statue The Three Graces is a Neoclassical sculpture, in marble, of the mythological three Charites, daughters of Zeus – identified on some engravings of the statue as, from left to right, Euphrosyne, Aglaea and Thalia – who were said to represent youth/beauty (Thalia), mirth (Euphrosyne), and elegance (Aglaea). The Graces presided over banquets and gatherings, to delight the guests of the gods.
        </motion.p>
        <div className="mt-20 text-xs text-gray-400">
          <p>Left click + drag: Rotate</p>
          <p>Scroll: Zoom</p>
        </div>
      </motion.div>      {/* Grace Selection Panel */}
      <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-full md:w-1/3 h-full flex flex-col justify-center p-4 md:p-8 z-20"
           style={{
             background: 'radial-gradient(circle at 90% center, rgba(5,5,5,0) 30%, #141414 70%)'
           }}>
        <ul className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 mb-8 text-white/20 font-serif text-base md:text-lg">
          {Object.entries(graceInfo).map(([key, grace]) => (
            <li 
              key={key}
              className={`cursor-pointer transition-all duration-800 hover:text-white text-center md:text-left ${
                selectedGrace === key ? 'text-white' : ''
              }`}
              onClick={() => onGraceSelect(key)}
            >
              {grace.title}
              {selectedGrace === key && (
                <div className="w-12 h-0.5 bg-white mt-4 mx-auto md:mx-0"></div>
              )}
            </li>
          ))}
        </ul><motion.p 
          key={selectedGrace}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-sm text-gray-400 leading-6 max-w-md"
        >
          {selectedGrace && graceInfo[selectedGrace as keyof typeof graceInfo]?.description}
        </motion.p>
      </div>

      {/* Info Panel */}
      <AnimatePresence>
        {isInfoOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute top-20 right-6 w-80 bg-black/80 backdrop-blur-sm p-6 rounded-lg ui-element z-30"
          >
            <h2 className="text-xl font-semibold mb-4 text-white">About Three Graces</h2>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">
              An interactive 3D experience featuring the classical sculpture of the Three Graces.
              Use your mouse to orbit around the scene and explore the artwork from different angles.
            </p>
            <p className="text-xs text-gray-400 mb-4">
              Original design by Tom Bogner. Model by 3DLadnik via Sketchfab.
            </p>
            <button
              className="text-sm text-blue-400 hover:text-blue-300"
              onClick={() => setIsInfoOpen(false)}
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-xs text-gray-500 font-light">
          Created by Anderson Mancini based on{' '}
          <a href="https://dribbble.com/shots/6767548-The-Three-Graces-Concept" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            Tom Bogner Design
          </a>
          .{' '}
          <a href="https://sketchfab.com/3d-models/3d-printable-the-three-graces-58e0ae19e2984b86883edc41bf43415a" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            Free model credits
          </a>
        </p>
      </div>
    </div>
  )
}
