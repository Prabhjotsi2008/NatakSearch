import lightHeroImg from '../assets/natak_search_hero_light.png'
import darkHeroImg from '../assets/natak_search_hero_dark.png'
import { useTheme } from '../contexts/themeContext'
import InputCont from './InputCont';

function Home() {
  const {theme} = useTheme();
  return (
    <div className="h-full flex flex-col p-4 gap-8 md:gap-12">

        <div className="flex flex-col sm:flex-row gap-6 md:gap-0 justify-around">

          <div className="sm:text-left flex flex-col gap-2 sm:gap-4 md:gap-6 font-semibold items-center justify-center sm:items-baseline sm:justify-baseline">
            <p className="text-2xl sm:text-3xl lg:text-5xl">Search <span className="text-indigo-700 dark:text-indigo-400">&</span> Discover</p>
            <p className="text-3xl sm:text-4xl lg:text-7xl"><span className="text-indigo-700 dark:text-indigo-400">TV</span> / <span className="text-indigo-700 dark:text-indigo-400">OTT</span></p>
            <p className="text-2xl sm:text-3xl lg:text-5xl">Shows <span className="text-indigo-700 dark:text-indigo-400">&</span> Series</p>
          </div>

          <div className='flex items-center justify-center select-none'>
            <img src={theme==="light" ? lightHeroImg : darkHeroImg} className="h-42 w-56 sm:h-56 sm:w-72 rounded-md" alt="Hero Image" />
          </div>
        </div>

        <InputCont/>
    </div>
  )
}

export default Home