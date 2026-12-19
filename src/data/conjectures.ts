export const description = 'Exploratory tests using public data, from the dates hidden in tides to the way a water bear walks.';

export const topics = ['Ocean', 'Earth', 'Life', 'Sky'] as const;

export const outcomes = {
  Measured: 'A direct comparison of archived measurements.',
  Qualified: 'The result held within the stated limits.',
  Candidate: 'A possible explanation that needs an independent check.',
  Mixed: 'Some tests supported the idea and others disagreed.',
  Miss: 'The prediction failed its test or a simpler explanation accounted for it.',
};

interface Entry {
  slug: string;
  topic: typeof topics[number];
  outcome: keyof typeof outcomes;
  title: string;
  result: string;
  limit: string;
  sources: [label: string, url: string][];
}

export const conjectures: Entry[] = [
  {
    slug: 'arctic-tides',
    topic: 'Ocean',
    outcome: 'Measured',
    title: 'When October became August in the Russian Arctic',
    result: 'Two gauges 502 km apart report identical monthly sea levels for all 420 months from 1955 to 1989. A 2011 copy of the western record, Bolvanskii Nos, agrees with the eastern one, Tadibe-Iaha, in just four of those months. Swapping in the eastern readings moves the annual peak from October to August and cuts its amplitude from 12.0 to 6.2 cm.',
    limit: 'The later record matches the size and peak month of both seasonal waves in a 2021 paper. Two missing months cannot explain the change under that model. Elsewhere in the Arctic, all 651 monthly values for Popova match a 2021 copy of Dikson. How the records changed remains unknown.',
    sources: [
      ['Medvedev, table 1', 'https://doi.org/10.31857/S0030157421060095'],
      ['PSMSL', 'https://psmsl.org/data/obtaining/'],
      ['Woods Hole', 'https://www.whoi.edu/science/po/arcticsealevel/data.html'],
    ],
  },
  {
    slug: 'repeated-tides',
    topic: 'Ocean',
    outcome: 'Measured',
    title: 'The same 164 days of sea level, eight years apart',
    result: 'At Miri in Borneo, every one of 3,936 hourly readings appears in both 2007 and 2015. A search of 4,783 coastal files found 49 repeated pairs at 32 locations. Of those, 48 match exactly and one differs by a constant centimetre.',
    limit: 'The tides and nearby ports favour 2007 at Miri. For many other pairs, the evidence cannot tell which date is right.',
    sources: [
      ['GESLA', 'https://gesla.org/'],
    ],
  },
  {
    slug: 'san-diego',
    topic: 'Ocean',
    outcome: 'Qualified',
    title: 'A repeated month changes San Diego’s storm ranking',
    result: 'San Diego’s March and April 1933 records share 528 identical hours. Excluding the suspect dates drops 1933 from fourth to 49th out of 115 years for maximum water height above the predicted tide.',
    limit: 'The highest measured water level stays the same. The rank depends on the tide model, and surviving paper records cover just 117 of the disputed hours.',
    sources: [
      ['1933 tide charts', 'https://catalog.data.gov/dataset/archival-and-discovery-of-march-2-1933-tsunami-event-on-marigrams'],
    ],
  },
  {
    slug: 'sumoto',
    topic: 'Ocean',
    outcome: 'Measured',
    title: 'A month of ocean readings on a straight line',
    result: 'At Sumoto, Japan, all 744 hourly values for May 2011 in an international archive fall on a rounded straight line. Japan’s original record differs by as much as 92 cm in one hour. The surrounding 1,440 hours match exactly.',
    limit: 'The line hides 49 cm of the month’s peak. The annual maximum survives. The files alone cannot identify where the substitution happened.',
    sources: [
      ['Japan Meteorological Agency', 'https://www.data.jma.go.jp/kaiyou/db/tide/genbo/index.php'],
      ['GESLA', 'https://gesla.org/'],
    ],
  },
  {
    slug: 'florida-clock',
    topic: 'Ocean',
    outcome: 'Candidate',
    title: 'A five-hour discrepancy in Florida',
    result: 'All 13 usable months at St. Petersburg in 1925–26 fit the tides best five hours later than labelled. NOAA and the international archive agree on all 9,515 readings. Recalculating the tide moves the estimated September 1926 storm surge peak by nine hours.',
    limit: 'The feeds share a source. Weather comparisons favour a later time but cannot pin down the hour. At Hilo, Hawaii, two versions of the same early observations carry labels ten hours apart.',
    sources: [
      ['NOAA', 'https://api.tidesandcurrents.noaa.gov/api/prod/'],
      ['GESLA', 'https://gesla.org/'],
    ],
  },
  {
    slug: 'anonymous-tides',
    topic: 'Ocean',
    outcome: 'Qualified',
    title: 'Dating a week of water to 1854',
    result: 'In a blind test, 30 days of anonymous tides revealed the correct gauge and exact recorded start hour in 35 of 82 cases. An open repeat got 360 of 689. One week alone identified 20 November 1854 at 04:00.',
    limit: 'The search used modern records from a known set of gauges. The 1854 example was the only one before 1860. The score measures agreement with the archive’s clock, which can itself be wrong.',
    sources: [
      ['GESLA', 'https://gesla.org/'],
    ],
  },
  {
    slug: 'paper-tides',
    topic: 'Ocean',
    outcome: 'Mixed',
    title: 'Can a modern tide date an old paper trace?',
    result: 'A search using the port, scale and spacing of hour marks dated three of four San Diego charts correctly on its first guess. The fourth chart’s true date came second.',
    limit: 'Changing the scale by 15% erased all three exact matches. In a further test at three concealed ports, the method identified every port and missed every date.',
    sources: [
      ['NOAA tide charts', 'https://www.ngdc.noaa.gov/hazard/data/marigrams/'],
    ],
  },
  {
    slug: 'seismic-clock',
    topic: 'Earth',
    outcome: 'Qualified',
    title: 'The date hidden in a seismogram',
    result: 'Three years of readings from each of six earthquake instruments gave start times within 82 minutes. With a list of 25 possible stations, a model of instrument delay and a half-hour grid, all six stations and times matched exactly.',
    limit: 'Without the station list, the largest location error was 1,375 km. Instrument response mattered even for the short list.',
    sources: [
      ['Project IDA', 'https://doi.org/10.7914/SN/ID'],
    ],
  },
  {
    slug: 'gravity-clock',
    topic: 'Earth',
    outcome: 'Qualified',
    title: 'Three days of gravity as a clock',
    result: 'Given three days of gravity readings, a search identified the instrument and came within a minute of the start time in 57 of 70 hidden trials. A separate check found 23 changes in instrument response in one Strasbourg recording.',
    limit: 'The search knew the five instruments from dated reference recordings. Removing the right one still produced confident guesses. A change in response has several possible causes.',
    sources: [
      ['Gravity observations', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9022419/'],
    ],
  },
  {
    slug: 'moon-in-wells',
    topic: 'Earth',
    outcome: 'Qualified',
    title: 'Following the Moon from underground',
    result: 'A model fitted to small changes in well water recovered a lunar cycle of about 29.531 days. The records also carried information about the changing Earth–Moon distance and the timing of alignments.',
    limit: 'The wells were selected for strong tides and the model assumed orbital physics. Its best eclipse example came from the development data. Estimates of mass did not hold up.',
    sources: [
      ['USGS water data', 'https://waterdata.usgs.gov/'],
    ],
  },
  {
    slug: 'earths-core',
    topic: 'Earth',
    outcome: 'Qualified',
    title: 'A trace of Earth’s liquid core in well water',
    result: 'In 88 selected US wells, the median ratio of the responses to two daily tides was 0.747. A model including resonance in Earth’s liquid core predicted 0.752. A simpler model predicted 1.',
    limit: 'Queensland wells gave a ratio closer to 0.70. Air pressure and the way each aquifer responds to tides limit what the measurements can say about the core.',
    sources: [
      ['USGS water data', 'https://waterdata.usgs.gov/'],
    ],
  },
  {
    slug: 'soil-eclipses',
    topic: 'Earth',
    outcome: 'Qualified',
    title: 'Finding eclipses with buried thermometers',
    result: 'An unusual pause in daytime warming picked out three dates from 5,479 days of US soil temperatures at 10 cm. The top three were the eclipses of 21 August 2017, 14 October 2023 and 8 April 2024.',
    limit: 'The 2017 eclipse informed the design. Two US networks share weather. In Germany one eclipse ranked second at 5 cm depth and 67th at 10 cm.',
    sources: [
      ['NOAA hourly temperatures', 'https://www.ncei.noaa.gov/pub/data/uscrn/products/hourly02/'],
    ],
  },
  {
    slug: 'carbon-eclipses',
    topic: 'Life',
    outcome: 'Qualified',
    title: 'An eclipse in the carbon absorbed by plants',
    result: 'Carbon uptake weakened around eclipse darkness in Australia and China. Four groups of sites each ranked their eclipse day first among 21 to 59 candidate days.',
    limit: 'The test knew the timing and shape of the eclipse. Two sites shared an event, clouds can mimic the effect and the European results were weaker.',
    sources: [
      ['ESS-DIVE', 'https://data.ess-dive.lbl.gov/'],
    ],
  },
  {
    slug: 'apollo-eclipses',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'What Apollo heard during lunar eclipses',
    result: 'During seven lunar eclipses an Apollo seismometer recorded more bursts per hour than in any of 40 comparison periods. Even the quietest eclipse exceeded the busiest comparison by a factor of 5.27.',
    limit: 'A search without the dates failed to find the eclipses reliably. Cooling can affect both the instrument and nearby ground, so the source of the bursts remains open.',
    sources: [
      ['Lunar seismic study', 'https://doi.org/10.1029/2022JE007704'],
    ],
  },
  {
    slug: 'gravity-eclipses',
    topic: 'Sky',
    outcome: 'Mixed',
    title: 'Forecasting eclipses from gravity',
    result: 'On two European recordings, combining an inferred calendar with predicted time intervals matched eclipse type and time within 30 minutes in 177 of 178 comparisons, covering 111 distinct eclipses.',
    limit: 'The combination came after scoring and two errors largely cancelled. Intervals alone scored 34 of 178. The combined approach scored 76 of 444 on a wider test. All 13 later runs missed the original perfect-forecast target.',
    sources: [
      ['NASA eclipse catalogue', 'https://eclipse.gsfc.nasa.gov/SEcat5/SEcat2001-2100.html'],
    ],
  },
  {
    slug: 'soil-probes',
    topic: 'Earth',
    outcome: 'Candidate',
    title: 'Which soil probe was deeper?',
    result: 'At Jamestown, North Dakota, the sensor labelled 10 cm warmed earlier and more strongly than the one labelled 5 cm in all 15 later warm months tested. The deeper moisture channel also responded first in 42 of 46 rain events with a clear order.',
    limit: 'There were 31 ties. The order reversed around maintenance in August 2025 and stayed normal in five warm months of 2026. Placement, hardware and labelling remain possible explanations.',
    sources: [
      ['US Climate Reference Network', 'https://www.ncei.noaa.gov/products/land-based-station/us-climate-reference-network'],
    ],
  },
  {
    slug: 'water-bears',
    topic: 'Life',
    outcome: 'Qualified',
    title: 'How a water bear walks and changes after a moult',
    result: 'Motion along a tardigrade’s body distinguished swinging legs from planted ones with 77.3% balanced accuracy across 37 animals. In a separate dataset, all 17 test animals with enough walking footage had a shorter tracked head-to-rear distance after moulting. The median decrease was 5.77%.',
    limit: 'A file header correction after inspection changed 16 of 17 to 17 of 17. Fresh skin could change how the tracker places landmarks. The walking test still needs a check in another lab.',
    sources: [
      ['Walking study', 'https://doi.org/10.1371/journal.pone.0310738'],
      ['Moult data', 'https://doi.org/10.5281/zenodo.21874584'],
    ],
  },
  {
    slug: 'moult-warning',
    topic: 'Life',
    outcome: 'Miss',
    title: 'Can movement predict a moult?',
    result: 'An alarm using earlier water bear movements caught 20 of 35 recorded moults in a retrospective test.',
    limit: 'It missed too many events and raised too many false alarms. A visible change after a moult gives little assurance of an advance warning.',
    sources: [
      ['Moult data', 'https://doi.org/10.5281/zenodo.21874584'],
    ],
  },
  {
    slug: 'stentor',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'Does a single cell remember a tap?',
    result: 'Across 357,894 responses from Stentor, the odds of contracting were five to nine times higher if the cell had contracted on the previous tap.',
    limit: 'A model accounting for differences between cells and how quickly each got used to tapping reproduced 89–97% of the association. The remaining effect varied with the time between taps.',
    sources: [
      ['Stentor study', 'https://doi.org/10.7554/eLife.112314'],
    ],
  },
  {
    slug: 'plankton',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'Do plankton turn the same way twice?',
    result: 'In three-dimensional tracks, copepods jumping 0.2 to 0.6 seconds apart turned the same way 59.6% of the time. Shuffling jumps within tracks gave 55.9%.',
    limit: 'The result depended on species, viewing angle and time between jumps. Momentum from the last jump can look like a decision.',
    sources: [
      ['Copepod tracks', 'https://doi.org/10.5281/zenodo.18846098'],
    ],
  },
  {
    slug: 'worm-turns',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'Which side a worm favours',
    result: 'C. elegans briefly favoured one direction after backing up. A second species, P. pacificus, showed a striking bend towards one side.',
    limit: 'Excluding strongly bent frames removed the second effect. The direction of travel showed no consistent preference in prey trials.',
    sources: [
      ['Worm movement data', 'https://zenodo.org/communities/open-worm-movement-database'],
    ],
  },
  {
    slug: 'whale-pauses',
    topic: 'Life',
    outcome: 'Miss',
    title: 'Does silence reset a sperm whale’s rhythm?',
    result: 'A test compared click timing before and after 8 to 100 seconds of silence with the change over an equally long stretch of continuous calling.',
    limit: 'The whales set aside for testing showed no extra reset after silence. A promising subgroup also failed a more specific check.',
    sources: [
      ['Whale recordings', 'https://doi.org/10.1038/s41467-024-47221-8'],
    ],
  },
  {
    slug: 'finch-repetitions',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'Do finches shorten the next repetition?',
    result: 'Four of five test birds with variable repeats seemed to follow a long run of one note with a shorter run the next time it appeared.',
    limit: 'Taking the surrounding song into account and checking for an interrupted phrase explained three cases. One bird is too little evidence for a general counting rule.',
    sources: [
      ['Song data', 'https://doi.org/10.6084/m9.figshare.3470165'],
    ],
  },
  {
    slug: 'fish-turns',
    topic: 'Life',
    outcome: 'Qualified',
    title: 'Which way will a fish turn?',
    result: 'Across 22 groups of young medaka, the chance of turning towards a neighbour rose from 42.7% when they faced parallel directions to 54.2% when they faced opposite ways.',
    limit: 'Heading added little once the model knew their recent movements. Tank walls and shared motion matter. Two zebrafish datasets disagreed.',
    sources: [
      ['Fish tracks', 'https://doi.org/10.7910/DVN/QTNPJL'],
    ],
  },
  {
    slug: 'bat-wingbeats',
    topic: 'Life',
    outcome: 'Qualified',
    title: 'Wingbeats after a hunt',
    result: 'All six bats with usable test recordings beat their wings faster after an aerial attack. The typical increase was 1.2 beats per second over the next 1.5 to 4 seconds.',
    limit: 'Other bouts of vigorous flapping had a similar aftereffect. Wingbeat timing alone could not reveal whether the bat caught an insect.',
    sources: [
      ['Bat recordings', 'https://doi.org/10.17632/9zfncc3t8j.1'],
    ],
  },
  {
    slug: 'honeybee-dance',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'The audience for a honeybee dance',
    result: 'Each additional follower was associated with a roughly 0.22-second shorter gap between detected waggle runs in the test group.',
    limit: 'The effect missed the stricter statistical threshold. A missed detection can lengthen an apparent gap and imitate audience feedback.',
    sources: [
      ['Dance data', 'https://doi.org/10.5281/zenodo.7928121'],
    ],
  },
  {
    slug: 'swift-moonlight',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'Moonrise in a swift’s thermometer',
    result: 'On selected nights, nine temperature readings from a bird tag distinguished moonrise from moonset on 71 of 79 nights for one swift and 45 of 46 for another.',
    limit: 'The pressure test failed. A harder test across all nights in another species distinguished waxing from waning on 63.6% and 58.7% of nights in two winters. The goal was 60% in each.',
    sources: [
      ['Tracking data', 'https://doi.org/10.17632/zfw758v6sv.1'],
    ],
  },
  {
    slug: 'antarctic-moonlight',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'Moonlight below Antarctic ice',
    result: 'In the eastern Weddell Sea, the strength of deep echoes relative to shallow ones was higher around full Moon in nine of ten test cycles. A second analysis reproduced a contrast of about 1.18 decibels.',
    limit: 'Correcting the assignment of nights to dates after inspection strengthened the pattern. It failed in the California Current. Echoes alone cannot identify the animals.',
    sources: [
      ['Weddell Sea observations', 'https://doi.org/10.1594/PANGAEA.860521'],
    ],
  },
  {
    slug: 'tree-rings',
    topic: 'Earth',
    outcome: 'Mixed',
    title: 'Do wet years linger in tree rings?',
    result: 'Across 528 US tree-ring chronologies, dry years had a larger immediate effect. A smaller fraction of that effect appeared to persist into the next year.',
    limit: 'A model with equal persistence after wet and dry years reproduced the pattern by varying the immediate response. The result failed to transfer beyond the US and Europe.',
    sources: [
      ['Tree-ring archive', 'https://www.ncei.noaa.gov/products/paleoclimatology/tree-ring'],
    ],
  },
  {
    slug: 'rodent-choices',
    topic: 'Life',
    outcome: 'Qualified',
    title: 'Old choices in mice and rats',
    result: 'Small random imbalances in stimuli many trials earlier helped predict a mouse’s next difficult choice, even after the favoured side changed. An auditory task in 25 rats also showed a long history effect.',
    limit: 'The relative influence of recent and older trials differed between species. Gradual accumulation of evidence can mimic explicit tracking of the task’s rules.',
    sources: [
      ['International Brain Laboratory', 'https://www.internationalbrainlab.org/'],
    ],
  },
  {
    slug: 'sleep-cycle',
    topic: 'Life',
    outcome: 'Mixed',
    title: 'Does waking reset a sleep cycle?',
    result: 'After 129 awakenings, the next period of REM sleep came about 34.5 minutes sooner than a fresh cycle would suggest.',
    limit: 'Placing imaginary interruptions at the same point in uninterrupted sleep gave 34.3 minutes. That leaves this test unable to tell how much of a cycle survives waking.',
    sources: [
      ['Sleep recordings', 'https://physionet.org/content/sleep-edfx/'],
    ],
  },
  {
    slug: 'aftershock-clouds',
    topic: 'Earth',
    outcome: 'Qualified',
    title: 'How aftershocks spread',
    result: 'The region occupied by aftershocks expanded by a factor of about 1.3 in 34 selected California sequences and about 1.6 in 21 Japanese sequences after allowing for background events.',
    limit: 'The cloud grew less in thickness than one model of uniform spreading predicted. That comparison was sensitive to the earthquake catalogue and the selection rules.',
    sources: [
      ['Earthquake catalogue', 'https://doi.org/10.7909/C3WD3XH1'],
    ],
  },
  {
    slug: 'tonga-wave',
    topic: 'Earth',
    outcome: 'Miss',
    title: 'The pressure wave from Tonga',
    result: 'Coastal water levels in the western Atlantic responded differently depending on the direction of the pressure wave from the 2022 Tonga eruption.',
    limit: 'Predictions based on that pattern failed in the eastern Atlantic, Europe and the Mediterranean. All the gauges recorded one eruption.',
    sources: [
      ['Tonga eruption study', 'https://doi.org/10.1126/science.abo7063'],
    ],
  },
  {
    slug: 'particle-escape',
    topic: 'Earth',
    outcome: 'Miss',
    title: 'Which way will a trapped particle escape?',
    result: 'In 12 of 17 test samples, a particle’s largest movement over the previous ten frames was positively associated with the direction of escape.',
    limit: 'The result missed the chosen statistical threshold. Predicting the line of likely motion was easier than predicting which end the particle would choose.',
    sources: [
      ['Particle tracks', 'https://faculty.college.emory.edu/sites/weeks/data/'],
    ],
  },
  {
    slug: 'martian-gusts',
    topic: 'Sky',
    outcome: 'Mixed',
    title: 'Do Martian gusts build faster than they fade?',
    result: 'Bursts of rapid air pressure fluctuations measured by InSight built up faster than they faded on all 30 Martian days set aside for testing.',
    limit: 'The Perseverance microphone missed one of two tests. A simulated delay in a wind sensor’s temperature response could mimic the shortest gusts.',
    sources: [
      ['Mars observations', 'https://doi.org/10.5281/zenodo.7863219'],
    ],
  },
  {
    slug: 'neptune',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'Neptune in a planet-hunting telescope',
    result: 'TESS recorded brightness variations of roughly 0.22% and 0.32% over periods of 12 to 21 hours in two seasons. Comparison stars and empty areas of sky were much quieter.',
    limit: 'Neptune’s atmosphere has several changing features. A separate K2 observation lacked the precision to confirm a stable 15.966-hour period.',
    sources: [
      ['TESS data', 'https://doi.org/10.17909/T9G593'],
    ],
  },
  {
    slug: 'cepheus',
    topic: 'Sky',
    outcome: 'Candidate',
    title: 'A dip in starlight every 10 hours and 49 minutes',
    result: 'A search of 1,023 binary systems found a recurring drop of roughly 0.1% in the light near TIC 376890702 in Cepheus. In 240 of 271 later observation windows, the light was dimmer at the predicted time than on either side.',
    limit: 'An early timing test missed in 2024. An independent timing calculation recovered the signal. The source could be an unresolved pair of stars, and its discovery history is unclear.',
    sources: [
      ['TESS light curves', 'https://archive.stsci.edu/hlsp/qlp'],
    ],
  },
  {
    slug: 'white-dwarf-calcium',
    topic: 'Sky',
    outcome: 'Candidate',
    title: 'Whose calcium is it?',
    result: 'The calcium absorption line towards the white dwarf WD J0850−5848 measured about 0.70 angstroms in equivalent width. After modelling light from a neighbouring star, the estimate fell to 0.079 ± 0.173 angstroms.',
    limit: 'The first test using the edges of the image missed its target. Subtracting the neighbour can also remove a genuine broad line. A new spectrum separating the two stars could settle this.',
    sources: [
      ['White dwarf study', 'https://arxiv.org/abs/2503.09734'],
      ['Original spectrum', 'https://arxiv.org/abs/2210.01608'],
    ],
  },
  {
    slug: 'second-white-dwarf',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'A white dwarf that kept its calcium',
    result: 'Light from a neighbour contributed about 3% of the measured spectrum towards WD J0818−1512. A narrow calcium line with an equivalent width of about 0.28 ± 0.07 angstroms remained in the compact image.',
    limit: 'The five other targets in this search failed the group test. Absorption between the star and Earth and the details of separating the light remain possible complications.',
    sources: [
      ['ESO archive', 'https://archive.eso.org/'],
    ],
  },
  {
    slug: 'starlight-deflection',
    topic: 'Sky',
    outcome: 'Mixed',
    title: 'A star passing in front of another',
    result: 'The apparent shift of a background star as Proxima Centauri passed in front of it went in the wrong direction for the predicted gravitational bending. Another encounter showed a shift compatible with bending.',
    limit: 'Stray light and changes in image shape can mimic a shift. The second case yielded no reliable mass measurement.',
    sources: [
      ['Gaia archive', 'https://gea.esac.esa.int/archive/'],
    ],
  },
  {
    slug: 'gaia-bh4',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'The changing brightness of Gaia BH4',
    result: 'TESS detected roughly 0.6% variation in the system’s brightness at twice the orbital frequency. The light curve helps constrain the timing.',
    limit: 'Other variability weakens the smaller signals. This analysis gave no reliable independent black hole mass or detection of gravitational lensing.',
    sources: [
      ['Gaia BH4 study', 'https://arxiv.org/abs/2612.04279'],
    ],
  },
  {
    slug: 'planet-spacing',
    topic: 'Sky',
    outcome: 'Mixed',
    title: 'Planet sizes and orbital gaps',
    result: 'Across 123 Kepler systems set aside for testing, the wider of two neighbouring orbital gaps tended to go with a larger difference in planet size.',
    limit: 'The effect shrank by about half from the first analysis and missed the threshold for this search. Undetected planets can change which gaps count as neighbours.',
    sources: [
      ['NASA Exoplanet Archive', 'https://exoplanetarchive.ipac.caltech.edu/'],
    ],
  },
  {
    slug: 'distant-dips',
    topic: 'Sky',
    outcome: 'Candidate',
    title: 'Two stellar dips 13.6 years apart',
    result: 'Two observations of KIC 10284575 are consistent with dimming lasting roughly a day. In another system, TOI-6667, timing and velocity measurements favoured a massive companion.',
    limit: 'Several orbits can connect isolated dips. The first KIC event was already published and light from a background object remains possible. Neither case confirmed a new planet.',
    sources: [
      ['TESS archive', 'https://archive.stsci.edu/missions-and-data/tess'],
    ],
  },
  {
    slug: 'vanishing-eclipses',
    topic: 'Sky',
    outcome: 'Miss',
    title: 'Do stellar eclipses disappear?',
    result: 'Comparing older and newer sky surveys turned up systems whose eclipses appeared to change or vanish.',
    limit: 'Differences in how the surveys measured the stars explained the most promising examples. No secure case survived.',
    sources: [
      ['ASAS survey', 'https://www.astrouw.edu.pl/asas/'],
    ],
  },
  {
    slug: 'gaia-transits',
    topic: 'Sky',
    outcome: 'Mixed',
    title: 'Can Gaia predict what TESS will see?',
    result: 'Of 26 possible long-period transits, two matched the initial timing search. A wider search of the image pixels added a third.',
    limit: 'All three look more like stellar systems than new planets. A timing match alone cannot identify what crossed the star.',
    sources: [
      ['Gaia archive', 'https://gea.esac.esa.int/archive/'],
      ['TESS archive', 'https://archive.stsci.edu/missions-and-data/tess'],
    ],
  },
  {
    slug: 'self-lensing',
    topic: 'Sky',
    outcome: 'Miss',
    title: 'A flash from a companion’s gravity',
    result: 'A search across 32 alignments in 29 binary systems looked for a flash as one companion’s gravity focused light from the other.',
    limit: 'The first test missed a known example because the threshold was unreachable. Revised brightness measurements recovered that example but found no convincing new one.',
    sources: [
      ['TESS archive', 'https://archive.stsci.edu/missions-and-data/tess'],
    ],
  },
  {
    slug: 'meteor-afterglows',
    topic: 'Sky',
    outcome: 'Miss',
    title: 'Can the first moments of a meteor trail predict its lifetime?',
    result: 'The WiPT2 archive contains 582 image sequences of persistent meteor trails. Three measures of early knots and flares added little predictive power once brightness and length were known.',
    limit: 'The sample already selects trails that persist. Short-lived trails could behave differently.',
    sources: [
      ['Meteor trail study', 'https://doi.org/10.1029/2024EA003704'],
    ],
  },
  {
    slug: 'scottish-meteor',
    topic: 'Sky',
    outcome: 'Candidate',
    title: 'A meteor over Scotland',
    result: 'A meteor seen by two cameras had a time, speed and direction consistent with extending the known 30 October 2022 meteor cluster beyond its reported area.',
    limit: 'Two catalogues repeated the same observation. A second proposed streak had just one view. A chance arrival remains possible.',
    sources: [
      ['Meteor cluster study', 'https://arxiv.org/abs/2401.04419'],
    ],
  },
  {
    slug: 'pegasus-meteors',
    topic: 'Sky',
    outcome: 'Candidate',
    title: 'Two July meteor bursts from Pegasus',
    result: 'Concentrated arrivals in July 2021 and July 2023 suggested a possible recurring filament of dust. Orbit calculations attributed most of the shift in where the paths cross Earth’s orbital plane to Jupiter.',
    limit: 'The two bursts were selected together. The match weakens when the calculation requires an actual encounter with Earth. A common origin and annual recurrence remain open.',
    sources: [
      ['Global Meteor Network', 'https://globalmeteornetwork.org/'],
    ],
  },
  {
    slug: 'comet-217p',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'A two-hour window for a comet outburst',
    result: 'Images of comet 217P/LINEAR on 16 February 2026 narrow the start of a brightening to about two hours. Several telescopes saw the increase long after its closest approach to the Sun.',
    limit: 'The outburst was already known. A test for an expanding shell failed, and the amount of dust and cause of the outburst remain uncertain.',
    sources: [
      ['Zwicky Transient Facility', 'https://irsa.ipac.caltech.edu/Missions/ztf.html'],
    ],
  },
  {
    slug: 'asteroid-tails',
    topic: 'Sky',
    outcome: 'Miss',
    title: 'Asteroids growing tails',
    result: 'An image search flagged signs of activity in four of 53 asteroid passages near the Sun. All four had been reported before.',
    limit: 'A second search aligned and combined images for five less precisely located passages. It found no new activity.',
    sources: [
      ['JPL small bodies', 'https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html'],
    ],
  },
  {
    slug: 'asteroid-rotation',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'Reading an asteroid’s rotation from its shadow',
    result: 'Older spin models predicted the orientation of later asteroid shadows better than a random rotation phase for 72 of 94 test asteroids. A stricter analysis retained the result for 37 of 51.',
    limit: 'A proposed improvement for the asteroid Cheruskia largely vanished when compared with a more recent model.',
    sources: [
      ['Asteroid shadow timings', 'https://sbnarchive.psi.edu/pds4/non_mission/smallbodiesoccultations_V4_0/data/'],
    ],
  },
  {
    slug: 'asteroid-moons',
    topic: 'Sky',
    outcome: 'Miss',
    title: 'A second shadow beside an asteroid',
    result: 'A search for extra dips as asteroids passed in front of stars found no convincing new moon.',
    limit: 'An isolated second disappearance needs another observation from a different position or a repeat event.',
    sources: [
      ['Asteroid shadow timings', 'https://sbnarchive.psi.edu/pds4/non_mission/smallbodiesoccultations_V4_0/data/'],
    ],
  },
  {
    slug: 'solar-flares',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'Flares from the same spot on the Sun',
    result: 'Successive flares from the same part of an active region tended to have more similar X-ray durations. Two modern GOES periods and a separate RHESSI comparison supported the pattern.',
    limit: 'The earliest GOES period failed and the second instrument saw a smaller effect. Flares from the same region share magnetic conditions and measurement biases.',
    sources: [
      ['NOAA solar flare archive', 'https://www.ngdc.noaa.gov/stp/space-weather/solar-data/solar-features/solar-flares/'],
    ],
  },
  {
    slug: 'radio-bursts',
    topic: 'Sky',
    outcome: 'Qualified',
    title: 'A frequency reset between radio bursts?',
    result: 'In one FAST telescope test set, the next group of flashes began above the preceding group’s final frequency about 63% of the time.',
    limit: 'Frequency already tends to drift down within a group. Comparing with the first flash instead of the last removed the apparent advantage.',
    sources: [
      ['FAST observations', 'https://doi.org/10.57760/sciencedb.Fastro.00030'],
    ],
  },
  {
    slug: 'pulsar-glitches',
    topic: 'Sky',
    outcome: 'Miss',
    title: 'Do larger jumps in a pulsar’s spin predict a longer wait?',
    result: 'In a portion of the Jodrell Bank catalogue held back for testing, larger jumps in spin tended to precede longer quiet intervals.',
    limit: 'The result missed the statistical threshold for this search. Multiple jumps from one pulsar share the same underlying star.',
    sources: [
      ['Jodrell Bank catalogue', 'https://www.jb.man.ac.uk/pulsar/glitches.html'],
    ],
  },
];
