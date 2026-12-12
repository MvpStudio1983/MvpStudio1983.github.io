export const komootHelp = {
  en: 'https://support.komoot.com/hc/en-us/articles/10115477099674-Export-and-import-Routes-and-Activities',
  fr: 'https://support.komoot.com/hc/fr/articles/10115477099674-Exporter-et-importer-des-itin%C3%A9raires-et-des-activit%C3%A9s',
  de: 'https://support.komoot.com/hc/de/articles/10115477099674-Routen-und-Touren-exportieren-und-importieren',
};
export const komootNavigation = 'https://support.komoot.com/hc/en-us/articles/10207935661338-Navigate-a-saved-route';
export const garminHelp = 'https://support.garmin.com/en-US/?faq=wKuZXCaZRP4mWPX5aRz5h5';
export const wahooHelp = 'https://support.wahoofitness.com/hc/en-us/articles/21692905750290-Routes-for-ELEMNT-computers';

export const gpxTopics = {
  pl: {
    komootGpx: {
      path: 'komoot-eksport-import-gpx/',
      title: 'Komoot GPX: eksport i otwieranie trasy na Windows | ContourRide',
      description: 'Pobierz trasę z Komoot jako GPX, otwórz ją na komputerze z Windows i zmień wybrany odcinek w ContourRide.',
      heading: 'Jak pobrać trasę z Komoot i otworzyć plik GPX na Windows',
      nav: 'Komoot: eksport i import GPX',
      teaser: 'Pobierz trasę z Komoot, sprawdź ślad na mapie i zapisz wersję po korekcie.',
      lead: 'Masz w Komoot zapisaną trasę rowerową? Pobierz ją jako GPX, aby obejrzeć linię przejazdu i zmienić wybrany odcinek na komputerze.',
      stepsHeading: 'Od Komoot do pliku po korekcie',
      steps: [
        ['Wyeksportuj trasę z Komoot', 'Na stronie Komoot otwórz zapisaną trasę i wybierz opcję pobrania pliku GPX. Jeśli przycisk jest niedostępny, sprawdź w Komoot dostęp do regionu, w którym trasa się zaczyna.'],
        ['Otwórz plik w ContourRide', 'Wybierz „Importuj GPX” na ekranie wyboru modelu albo w bibliotece. Porównaj początek, koniec i przebieg z trasą w Komoot. Przed zmianami zachowaj oryginalny plik.'],
        ['Przelicz fragment i zapisz kopię', 'Jeśli chcesz ominąć wybrany odcinek, ustaw kotwice A i B i sprawdź wariant objazdu. ContourRide Pro zapisze nowy GPX, który możesz wczytać w Komoot jako planowaną trasę albo przesłać do zgodnego GPS.'],
      ],
      noteHeading: 'Co zostaje w GPX',
      note: 'Przebieg śladu można przenosić między aplikacjami. Zawartość powiązana z kontem, np. zdjęcia i komentarze, pozostaje w Komoot. Zgodna nawigacja odczyta linię przejazdu zgodnie z własnym sposobem obsługi GPX.',
      sources: [['Eksport i import tras w pomocy Komoot', komootHelp.en]],
    },
    device: {
      path: 'trasa-gpx-garmin-wahoo/',
      title: 'Trasa rowerowa GPX na Garmin lub Wahoo | ContourRide',
      description: 'Zaplanuj trasę rowerową na Windows, zapisz GPX w ContourRide Pro i wczytaj ją do zgodnego licznika Garmin lub Wahoo.',
      heading: 'Jak wgrać trasę rowerową GPX do Garmina lub Wahoo',
      nav: 'GPX na Garmin i Wahoo',
      teaser: 'Przenieś trasę z komputera do zgodnego licznika GPS.',
      lead: 'Przygotuj ślad na komputerze i prześlij go do licznika przed jazdą. Sprawdź najpierw, czy Twój model przyjmuje pliki GPX przez aplikację producenta.',
      stepsHeading: 'Z Windows na licznik rowerowy',
      steps: [
        ['Zapisz gotową trasę jako GPX', 'Na ekranie wyniku lub w bibliotece wybierz „Zapisz GPX” w ContourRide Pro. Nadaj plikowi nazwę, po której rozpoznasz go na liczniku.'],
        ['Zaimportuj trasę w aplikacji producenta', 'Dla zgodnego Garmina użyj importu kursu w Garmin Connect. Dla Wahoo ELEMNT wybierz sposób importu pliku opisany dla danego modelu. Następnie zsynchronizuj urządzenie.'],
        ['Otwórz trasę przed startem', 'Upewnij się, że licznik pokazuje właściwy kierunek, start i spodziewany dystans. Wskazówki skrętu zależą od modelu i sposobu importu.'],
      ],
      noteHeading: 'Import i eksport GPX w ContourRide',
      note: 'Pliki GPX otworzysz w Demo i Pro. Eksport trasy po zmianach jest dostępny w Pro.',
      sources: [['Import trasy w Garmin Connect', garminHelp], ['Obsługa tras w Wahoo ELEMNT', wahooHelp]],
    },
  },
  en: {
    komootGpx: {
      path: 'en/export-komoot-route-gpx/',
      title: 'Export a Komoot Route as GPX and Open It on Windows | ContourRide',
      description: 'Download a cycling route from Komoot as a GPX file, open it on Windows, edit a section, and export a revised track with ContourRide Pro.',
      heading: 'How to export a Komoot route as GPX on Windows',
      nav: 'Komoot GPX export and import',
      teaser: 'Download a Komoot route, inspect its track on your PC, and save a revised copy.',
      lead: 'Use GPX to move a saved Komoot cycling route to your PC. You can inspect the track in ContourRide, calculate a detour, and export a new copy for your GPS device.',
      stepsHeading: 'From a saved Komoot route to a revised GPX',
      steps: [
        ['Download the GPX from Komoot', 'Open the saved route on the Komoot website and choose the GPX download option. If it is unavailable, check whether you have access to the region where the route starts.'],
        ['Open and check the track in ContourRide', 'Choose Import GPX on the planning screen or in the library. Verify the start, finish, and direction against the original route. Keep the original file if you want to compare the two tracks later.'],
        ['Reroute a section and export a copy', 'Use anchors A and B to calculate a detour between two points on the imported track. Save GPX in ContourRide Pro. You can import the result into Komoot as a planned route or use it on a compatible GPS device.'],
      ],
      noteHeading: 'What transfers with the GPX file',
      note: 'A GPX file carries the track geometry. Photos, comments, and other account content remain in Komoot. Your GPS device or navigation app determines how the imported track is displayed and followed.',
      sources: [['Komoot help on exporting and importing routes', komootHelp.en]],
    },
    device: {
      path: 'en/gpx-cycling-route-garmin-wahoo/',
      title: 'Import a Cycling GPX Route to Garmin or Wahoo | ContourRide',
      description: 'Plan a cycling route on Windows, save GPX in ContourRide Pro, and load the course onto a compatible Garmin or Wahoo bike computer.',
      heading: 'How to load a cycling GPX route onto Garmin or Wahoo',
      nav: 'GPX routes for Garmin and Wahoo',
      teaser: 'Move a planned bike route from your PC to a compatible GPS computer.',
      lead: 'Prepare the ride on your PC and transfer the GPX before setting off. Check how your bike computer accepts GPX files and displays a planned course.',
      stepsHeading: 'From Windows to your bike computer',
      steps: [
        ['Export the route as GPX', 'Choose Save GPX from the results screen or library in ContourRide Pro. Give the file a name you will recognize on the device.'],
        ['Import the course for your device', 'For a compatible Garmin, use the course import in Garmin Connect. For Wahoo ELEMNT, use the file import method supported by your model. Sync the route to your bike computer.'],
        ['Review the route before the ride', 'Open the course on the device and check the start, direction, and distance. Turn prompts depend on your device and how the track is imported.'],
      ],
      noteHeading: 'GPX import and export in ContourRide',
      note: 'Both Demo and Pro can open GPX files. Use Pro to export a route after you plan or edit it.',
      sources: [['Importing a course in Garmin Connect', garminHelp], ['Routes on Wahoo ELEMNT computers', wahooHelp]],
    },
  },
};
