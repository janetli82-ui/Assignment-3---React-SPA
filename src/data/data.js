const miracles = [
  {
    category:"earthly palaces",
    name: "The Great Wall",
    img:"great-wall.jpg",
    buildDate: "Qin Dynasty (3rd century BC)",
    ticket: "40 RMB",
    location: "Beijing, China",
    history: "Built over 2,000 years ago, the Great Wall was China's ancient defense system against northern invaders. Emperor Qin Shi Huang connected earlier walls, but most of what stands today was built during the Ming Dynasty (1368–1644). It stretches thousands of miles across mountains and deserts, a testament to human labor and endurance."
  },
  {
    category:"earthly palaces",
    name: "Palace Museum",
    img:"palace.jpg",
    buildDate: "Ming Dynasty (1420 AD)",
    ticket: "60 RMB",
    location: "Beijing, China",
    history: "From 1420 to 1912, this sprawling palace complex in Beijing was the political heart of China. Home to 24 emperors of the Ming and Qing dynasties, its 980 buildings symbolize imperial power. Ordinary people were forbidden from entering—hence its name."
  },
  { 
    category:"heavenly echoes",
    name: "Yuanmingyuan",
    img:"old.jpg",
    buildDate: "Qing Dynasty (18th century)",
    ticket: "25 RMB",
    location: "Beijing, China",
    history: "Once a masterpiece of Chinese and European garden design, Yuanmingyuan was a lavish imperial retreat near Beijing. In 1860, during the Second Opium War, British and French troops looted and burned it to the ground. Its ruins today serve as a reminder of cultural destruction and colonial aggression."
  },
  {
    category:"heavenly echoes",
    img:"buddha.jpg",
    name: "Leshan Giant Buddha",
    buildDate: "Tang Dynasty (713-803 AD)",
    ticket: "80 RMB",
    location: "Leshan, Sichuan, China",
    history: "Carved into a cliff face during the Tang Dynasty (713–803 AD), this 71-meter-tall stone Buddha overlooks the confluence of three rivers. A monk named Haitong initiated the project, hoping the Buddha would calm the turbulent waters for passing ships. It took 90 years to complete."
  },
  {
    category: "heavenly echoes",
    name: "Potala Palace",
    img: "buda.jpg",
    buildDate: "7th century, rebuilt in the 17th century",
    ticket: "200 RMB",
    location: "Lhasa, Tibet, China",
    history: "Perched on a hill in Lhasa, Tibet, this fortress-palace was the winter residence of the Dalai Lamas starting in the 7th century. It has over 1,000 rooms, golden tombs, and sacred Buddhist relics. Today, it’s a UNESCO site and a symbol of Tibetan Buddhism."
  },
  {
    category:"heavenly echoes",
    name: "Mogao Caves",
    img:"cave.jpg",
    buildDate: "4th century AD onwards",
    ticket: "238 RMB",
    location: "Dunhuang, Gansu, China",
    history: "Beginning in the 4th century, Buddhist monks carved hundreds of caves into a desert cliff in northwest China. Inside, they painted vibrant murals and stored thousands of ancient scriptures. Sealed for centuries, the caves were rediscovered in 1900, revealing a lost world of Silk Road art."
  },
  {
    category:"earthly palaces",
    name: "Terracotta Army",
    img:"army.jpg",
    buildDate: "Qin Dynasty (3rd century BC)",
    ticket: "120 RMB",
    location: "Xi'an, Shaanxi, China",
    history: "Discovered in 1974 near Xi'an, this army of thousands of life-sized clay soldiers guarded the tomb of China’s first emperor, Qin Shi Huang. Each warrior has unique facial features, reflecting the craftsmen's extraordinary skill. Built to protect him in the afterlife, they remained hidden for over 2,000 years."
   },
  { 
    category:"earthly palaces",
    name: "Mawangdui Han Tombs",
    img:"tomb.jpg",
    buildDate: "Western Han Dynasty (2nd century BC)",
    ticket: "free, but museum reservation required",
    location: "Changsha, Hunan, China",
    history: "In the 1970s, archaeologists near Changsha uncovered three tombs from the Han Dynasty (2nd century BC). They found an incredibly preserved body of a noblewoman (Lady Dai), along with silk paintings, lacquerware, and texts on health and philosophy—offering an intimate glimpse into ancient Chinese life."
  }
]
export default miracles

export const getHeavenlyEchoes = () => {
    return miracles.filter((item) => item.category === "heavenly echoes");
}


export const getEarthlyPalaces = () => {
    return miracles.filter((item) => item.category === "earthly palaces");
}