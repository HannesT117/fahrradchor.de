<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import CpcH2 from '#lib/components/CpcH2.svelte';
	import CpcParagraph from '#lib/components/CpcParagraph.svelte';
	import CpcSection from '#lib/components/CpcSection.svelte';
	import CpcInfoBox from '#lib/components/CpcInfoBox.svelte';
	import CpcGalleryGrid from '#lib/components/CpcGalleryGrid.svelte';
	import BgImage from '#lib/img/cpc_konzert_small.webp';
	import FriedemannImage from '#lib/img/friedemann.webp?enhanced';
	import SebImage from '#lib/img/seb.webp?enhanced';
	import TentsImage from '#lib/img/tents.webp?enhanced';
	import CpcLink from '#lib/components/CpcLink.svelte';
	import CpcButtonLink from '#lib/components/CpcButtonLink.svelte';

	const imageFiles = import.meta.glob<Picture>(
		'#lib/img/gallery/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp}',
		{
			eager: true,
			query: {
				enhanced: true
			},
			import: 'default'
		}
	);
	const imageModules = Object.values(imageFiles);
</script>

<svelte:head>
	<title>Collegium Pedale Cantorum - Der Fahrradchor</title>
	<meta
		name="description"
		content="Collegium Pedale Cantorum: Ein Fahrradchor mit vier- bis achtstimmiger Musik von Renaissance bis Jazz, unterwegs vor allem in Brandenburg, Mecklenburg-Vorpommern und Sachsen-Anhalt."
	/>
	<link rel="preload" fetchpriority="high" as="image" href={BgImage} type="image/webp" />
</svelte:head>

<div class="bg-choir -mt-20 mb-8 h-[88vh] w-full bg-cover bg-center">
	<div class="flex h-full w-full flex-col justify-end p-8 lg:items-center">
		<h1 class="hidden">Collegium Pedale Cantorum</h1>
		<CpcButtonLink href="/konzerte/">Zu den Konzerten 2026</CpcButtonLink>
	</div>
</div>

<div class="flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:px-8">
	<CpcH2>Der Fahrradchor mit vielseitigem Programm</CpcH2>
	<div>
		<enhanced:img
			class="rounded-xs object-contain md:float-right md:ml-8 md:w-2/5"
			src={TentsImage}
			alt="Eine Wiese voll Zelten mit der Sonne im Hintergrund"
		/>
		<CpcParagraph>
			Jedes Jahr im Sommer geht das Ensemble „Collegium Pedale Cantorum" mit dem Fahrrad auf
			Chorreise. Matte, Schlafsack und Zelte sind dabei unverzichtbare Ausrüstung.
		</CpcParagraph>
		<CpcParagraph>
			Durch eine lebendige Moderation spricht das „Collegium Pedale Cantorum" das Publikum ganz
			direkt an und begeistert für die Musik. Aus der Freude am Musizieren und Zuhören soll auch
			Freude für andere erwachsen. Das Ensemble sammelt daher jedes Jahr für gemeinnützige Projekte
			und bittet am Ausgang herzlich um die Spenden der Konzertbesucher:innen.
		</CpcParagraph>
		<CpcParagraph>
			Zum musikalischem Programm gehört vier- bis achtstimmige Chormusik von der Renaissancezeit bis
			zum Jazz. Ebenso wird Instrumentalmusik aus verschiedenen Musikepochen für unterschiedliche
			Besetzungen dargeboten. Derzeit umfasst das Ensemble 20 bis 25 Sängerinnen und Sänger. Die
			Mitglieder des Chores haben professionell mit Musik zu tun oder betreiben sie als
			anspruchsvolles Hobby.
		</CpcParagraph>
	</div>

	<CpcSection title="Der Dirigent">
		<div class="relative">
			<enhanced:img
				class="rounded-sm object-cover md:h-80 md:w-1/2"
				src={FriedemannImage}
				alt="Friedemann Lessing beim Dirigieren"
			/>
			<div class="mt-4 md:absolute md:top-0 md:mt-0 md:ml-[40%] md:flex md:h-full md:items-center">
				<div class="rounded-sm md:bg-white md:p-8 md:pl-16 md:drop-shadow-xl md:dark:text-black">
					<CpcParagraph>
						Kreiskantor Friedemann Lessing aus Osterburg hat das Ensemble 1986 ins Leben gerufen und
						ist seitdem Leiter des Collegium Pedale Cantorums.
					</CpcParagraph>
				</div>
			</div>
		</div>
	</CpcSection>

	<CpcSection title="Die Konzertreise">
		<CpcParagraph>Mit neuem Programm geht es jedes Jahr im Sommer auf Tour.</CpcParagraph>

		<div class="gap-6 md:flex md:flex-row-reverse">
			<div class="md:float-right md:max-w-96 md:overflow-hidden">
				<enhanced:img
					class="max-h-full min-w-full rounded-sm md:min-h-full md:object-cover md:object-right"
					src={SebImage}
					alt="Ein Fahrrad fahrendes CPC-Mitglied auf einem ländlichen Radweg von hinten"
				/>
			</div>
			<div class="mt-4 h-fit grid-flow-row grid-cols-2 gap-4 md:flex-1 lg:grid">
				<CpcInfoBox title="Die Route">
					<CpcParagraph>
						Unsere Reise führt uns durch verschiedene Regionen Ostdeutschlands. Der Chor fährt die
						Strecke zwischen den Konzertorten mit dem Fahrrad, zwischen 20 bis 60 Kilometer pro Tag.
					</CpcParagraph>
				</CpcInfoBox>

				<CpcInfoBox title="Das Programm">
					<CpcParagraph>
						Jedes Jahr im Frühjahr trifft sich der Chor, über das Sommerprogramm abzustimmen. Auf
						unserer Tour singen wir ein buntes Programm, von Altmeistern der Rennaisance über
						Volkslieder und Gospels bis hin zu Popsongs.
					</CpcParagraph>
				</CpcInfoBox>

				<CpcInfoBox title="Der Rahmen">
					<CpcParagraph>
						Der Eintritt zu den Konzerten ist frei. Die Chormitglieder nehmen sich für die Tour
						Urlaub von ihrer Arbeit und finanzieren die Reise selbst. Für einen guten Zweck bitten
						wir am Ende des Konzerts um eine Spende für <CpcLink
							href="https://www.german-doctors.de/"
						>
							German Doctors
						</CpcLink>.
					</CpcParagraph>
				</CpcInfoBox>

				<CpcInfoBox title="Die Termine" link="/konzerte" linkText="Zum Kalender">
					<CpcParagraph>
						2025 tourten wir vom 26. Juli bis 2. August in der Altmark. Die einzelnen Daten der
						Konzerte sind in unserem Kalender zu finden.
					</CpcParagraph>
				</CpcInfoBox>
			</div>
		</div>
	</CpcSection>

	<CpcSection title="Impressionen">
		<CpcGalleryGrid images={imageModules} chunkSize={7} />
	</CpcSection>
</div>
