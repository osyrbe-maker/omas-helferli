/* =====================================================================
   OMAS HELFERLI – alle Inhalte der App stehen in dieser einen Datei.

   So fügt man etwas hinzu:
   - Neue Anleitung: in einem Bereich unter "anleitungen" einen Block
     { titel, untertitel, schritte: [ ... ] } kopieren und anpassen.
   - Jeder Schritt hat "text" (Pflicht), optional "tipp" (gelber Kasten)
     und optional "bild" (Dateiname eines Fotos im Ordner "bilder/",
     z. B. "bilder/fernbedienung-ein.jpg").
   - entwurf: true  zeigt der Familie, dass die Schritte noch am echten
     Gerät geprüft werden müssen. Nach dem Prüfen einfach löschen.
   ===================================================================== */

window.HELFERLI = {
  name: "Marita",

  /* Bild oben auf der Startseite */
  titelbild: "bilder/familie.jpg",

  /* Familie für den Knopf "Hilfe rufen". Nummern noch eintragen. */
  kontakte: [
    { name: "Name eintragen", nummer: "" },
    { name: "Name eintragen", nummer: "" }
  ],

  bereiche: [
    {
      id: "fernsehen",
      bild: "bilder/kachel-fernsehen.jpg",
      titel: "Fernsehen",
      icon: "tv",
      farbe: "#1f5fae",
      anleitungen: [
        {
          id: "tv-normal",
          titel: "Normales Fernsehen",
          untertitel: "ARD, ZDF und alle Sender mit MagentaTV",
          entwurf: true,
          schritte: [
            { text: "Zuerst den Strom einschalten: Nimm die kleine weiße Fernbedienung und drücke in der untersten Reihe bei ALL auf ON.", bild: "bilder/strom-an.jpg", tipp: "Damit bekommen Fernseher, Sonos-Lautsprecher und die anderen Geräte Strom." },
            { text: "Schalte den Fernseher ein: Nimm die LG-Fernbedienung und drücke oben links den roten Knopf.", bild: "bilder/lg-ein.jpg" },
            { text: "Jetzt nimm die schmale schwarze Fernbedienung, auf der unten fire tv steht.", bild: "bilder/fire-home.jpg", tipp: "Mit ihr wählst du, was du sehen möchtest." },
            { text: "Drücke die Taste mit dem Häuschen.", bild: "bilder/fire-home.jpg" },
            { text: "Drücke auf den Rand vom großen Ring, bis das Bild MagentaTV hell umrandet ist. Dann drücke in die Mitte vom Ring.", bild: "bilder/fire-ring.jpg", tipp: "Rand oben, unten, links, rechts zum Wandern. Mitte zum Auswählen." },
            { text: "Jetzt läuft Fernsehen. Einen anderen Sender bekommst du mit der langen Taste rechts: oben drücken für weiter, unten drücken für zurück.", bild: "bilder/fire-kanal.jpg" },
            { text: "Lauter oder leiser: Auf der LG-Fernbedienung links die Wippe oben (Plus) oder unten (Minus) drücken.", bild: "bilder/lg-lautstaerke.jpg" },
            { text: "Zum Ausschalten drückst du auf der LG-Fernbedienung wieder den roten Knopf oben links.", bild: "bilder/lg-ein.jpg" },
            { text: "Wenn du ganz fertig bist: Auf der kleinen weißen Fernbedienung bei ALL auf OFF drücken. Dann ist überall der Strom aus.", bild: "bilder/strom-aus.jpg" }
          ]
        },
        {
          id: "tv-netflix",
          titel: "Netflix schauen",
          untertitel: "Filme und Serien",
          entwurf: true,
          schritte: [
            { text: "Zuerst den Strom einschalten: Nimm die kleine weiße Fernbedienung und drücke in der untersten Reihe bei ALL auf ON.", bild: "bilder/strom-an.jpg", tipp: "Damit bekommen Fernseher, Sonos-Lautsprecher und die anderen Geräte Strom." },
            { text: "Schalte den Fernseher ein: Nimm die LG-Fernbedienung und drücke oben links den roten Knopf.", bild: "bilder/lg-ein.jpg" },
            { text: "Jetzt nimm die schmale schwarze Fernbedienung, auf der unten fire tv steht.", bild: "bilder/fire-netflix.jpg", tipp: "Mit ihr wählst du, was du sehen möchtest." },
            { text: "Drücke unten die weiße Taste, auf der NETFLIX steht.", bild: "bilder/fire-netflix.jpg", tipp: "Nur diese Taste am Fire TV nehmen, nicht die Netflix-Taste auf der großen LG-Fernbedienung. Der Fernseher wechselt von selbst, das kann ein paar Sekunden dauern." },
            { text: "Wenn Bilder mit Namen kommen: Wähle mit dem Ring dein Bild aus und drücke in die Mitte.", bild: "bilder/fire-ring.jpg" },
            { text: "Mit dem Rand vom Ring gehst du zu einem Film. Drücke in die Mitte, dann startet er.", bild: "bilder/fire-ring.jpg" },
            { text: "Anhalten und weiterschauen: Drücke die Taste mit Dreieck und zwei Strichen.", bild: "bilder/fire-play.jpg" },
            { text: "Lauter oder leiser: Auf der LG-Fernbedienung links die Wippe oben (Plus) oder unten (Minus) drücken.", bild: "bilder/lg-lautstaerke.jpg" },
            { text: "Zum Ausschalten drückst du auf der LG-Fernbedienung wieder den roten Knopf oben links.", bild: "bilder/lg-ein.jpg" },
            { text: "Wenn du ganz fertig bist: Auf der kleinen weißen Fernbedienung bei ALL auf OFF drücken. Dann ist überall der Strom aus.", bild: "bilder/strom-aus.jpg" }
          ]
        },
        {
          id: "tv-amazon",
          titel: "Amazon Prime schauen",
          untertitel: "Filme und Serien von Amazon",
          entwurf: true,
          schritte: [
            { text: "Zuerst den Strom einschalten: Nimm die kleine weiße Fernbedienung und drücke in der untersten Reihe bei ALL auf ON.", bild: "bilder/strom-an.jpg", tipp: "Damit bekommen Fernseher, Sonos-Lautsprecher und die anderen Geräte Strom." },
            { text: "Schalte den Fernseher ein: Nimm die LG-Fernbedienung und drücke oben links den roten Knopf.", bild: "bilder/lg-ein.jpg" },
            { text: "Jetzt nimm die schmale schwarze Fernbedienung, auf der unten fire tv steht.", bild: "bilder/fire-netflix.jpg", tipp: "Mit ihr wählst du, was du sehen möchtest." },
            { text: "Drücke unten die blaue Taste, auf der prime video steht.", bild: "bilder/fire-prime.jpg", tipp: "Nur diese Taste am Fire TV nehmen, nicht die Prime-Taste auf der großen LG-Fernbedienung. Der Fernseher wechselt von selbst, das kann ein paar Sekunden dauern." },
            { text: "Mit dem Rand vom Ring gehst du zu einem Film. Drücke in die Mitte, dann startet er.", bild: "bilder/fire-ring.jpg" },
            { text: "Anhalten und weiterschauen: Drücke die Taste mit Dreieck und zwei Strichen.", bild: "bilder/fire-play.jpg" },
            { text: "Lauter oder leiser: Auf der LG-Fernbedienung links die Wippe oben (Plus) oder unten (Minus) drücken.", bild: "bilder/lg-lautstaerke.jpg" },
            { text: "Zum Ausschalten drückst du auf der LG-Fernbedienung wieder den roten Knopf oben links.", bild: "bilder/lg-ein.jpg" },
            { text: "Wenn du ganz fertig bist: Auf der kleinen weißen Fernbedienung bei ALL auf OFF drücken. Dann ist überall der Strom aus.", bild: "bilder/strom-aus.jpg" }
          ]
        },
        {
          id: "tv-kein-bild",
          titel: "Kein Bild oder kein Ton",
          untertitel: "Wenn etwas nicht geht",
          entwurf: true,
          schritte: [
            { text: "Keine Sorge, das passiert jedem. Wir prüfen es zusammen." },
            { text: "Ist der Strom an? Drücke auf der kleinen weißen Fernbedienung bei ALL einmal auf ON.", bild: "bilder/strom-an.jpg" },
            { text: "Nimm die LG-Fernbedienung. Das ist die rundliche glänzende.", bild: "bilder/lg.jpg" },
            { text: "Drücke unter dem großen Ring die runde Taste mit dem Stecker. Sie liegt zwischen NETFLIX und prime video.", bild: "bilder/lg-eingang.jpg", tipp: "Unten im Bild erscheint eine Leiste mit HDMI 1, HDMI 2, HDMI 3, HDMI 4." },
            { text: "Für Fernsehen, Netflix und Amazon: Wähle HDMI 3. Für Musik vom Stick: Wähle HDMI 4.", bild: "bilder/lg-ok.jpg", tipp: "Zum Wandern auf den Rand vom großen Ring links oder rechts drücken, zum Auswählen auf das Rädchen in der Mitte drücken." },
            { text: "Kein Ton? Drücke auf der LG-Fernbedienung ein paar Mal die Wippe links oben (Plus).", bild: "bilder/lg-lautstaerke.jpg" },
            { text: "Immer noch nichts? Schalte den Fernseher mit dem roten Knopf der LG-Fernbedienung aus, zähle bis 10 und schalte ihn wieder ein.", bild: "bilder/lg-ein.jpg" },
            { text: "Wenn es dann noch nicht geht: Ruf einfach die Familie an, per WhatsApp oder Telefon." }
          ]
        }
      ]
    },
    {
      id: "musik",
      bild: "bilder/kachel-musik.jpg",
      titel: "Musik hören",
      icon: "musik",
      farbe: "#8a3a8f",
      anleitungen: [
        {
          id: "radio-psr",
          titel: "Radio PSR mit Alexa",
          untertitel: "Den Leipziger Sender einschalten",
          entwurf: true,
          schritte: [
            { text: "Geh zu Alexa, dem kleinen Bildschirm mit Lautsprecher.", bild: "bilder/echo-show.jpg", tipp: "Du musst nichts drücken. Alexa hört auf deine Stimme." },
            { text: "Sag langsam und deutlich: „Alexa, mein Radio.“", bild: "bilder/echo-show.jpg", tipp: "Wenn Alexa zuhört, leuchtet unten am Bildschirm ein blauer Streifen." },
            { text: "Kommt nicht Radio PSR Leipzig? Dann sag den ganzen Satz: „Alexa, spiele Radio PSR Leipzig auf Tjun-Inn.“", tipp: "Sprich es so, wie es dasteht: Tjun-Inn. Das Wort ist wichtig, dann kommt genau der Leipziger Sender." },
            { text: "Zu leise oder zu laut? Sag: „Alexa, lauter.“ oder „Alexa, leiser.“", tipp: "Du kannst auch eine Zahl sagen, zum Beispiel: „Alexa, Lautstärke 5.“" },
            { text: "Zum Ausschalten sag: „Alexa, stopp.“" }
          ]
        },
        {
          id: "musik-usb",
          titel: "Unsere Musik vom USB-Stick",
          untertitel: "Lieder über den Panasonic-Spieler",
          entwurf: true,
          schritte: [
            { text: "Zuerst den Strom einschalten: Nimm die kleine weiße Fernbedienung und drücke in der untersten Reihe bei ALL auf ON.", bild: "bilder/strom-an.jpg", tipp: "Damit bekommen Fernseher, Sonos-Lautsprecher und die anderen Geräte Strom." },
            { text: "Der USB-Stick mit dem weißen Band steckt vorne im Panasonic-Gerät. Lass ihn dort.", bild: "bilder/pana-usb.jpg", tipp: "Das Panasonic-Gerät steht unter dem Fernseher." },
            { text: "Schalte den Fernseher ein: LG-Fernbedienung, oben links der rote Knopf.", bild: "bilder/lg-ein.jpg" },
            { text: "Nimm die Panasonic-Fernbedienung und drücke oben links den roten runden Knopf.", bild: "bilder/pana-ein.jpg" },
            { text: "Auf der LG-Fernbedienung: Drücke unter dem großen Ring die runde Taste mit dem Stecker und wähle HDMI 4.", bild: "bilder/lg-eingang.jpg", tipp: "Zum Wandern auf den Rand vom großen Ring drücken, zum Auswählen auf das Rädchen in der Mitte drücken." },
            { text: "Auf der Panasonic-Fernbedienung: Drücke die Taste HOME.", bild: "bilder/pana-home.jpg" },
            { text: "Gehe mit den Pfeilen zu Musik und drücke OK. Dann wähle USB und drücke wieder OK.", bild: "bilder/pana-ok.jpg" },
            { text: "Wähle ein Lied mit den Pfeilen und drücke die blaue Taste PLAY.", bild: "bilder/pana-play.jpg" },
            { text: "Nächstes Lied: Blaue Taste rechts mit den zwei Pfeilen und dem Strich.", bild: "bilder/pana-skip.jpg" },
            { text: "Anhalten: PAUSE. Weiter geht es mit PLAY.", bild: "bilder/pana-pause.jpg" },
            { text: "Lauter oder leiser: LG-Fernbedienung, die Wippe links mit Plus und Minus.", bild: "bilder/lg-lautstaerke.jpg" },
            { text: "Zum Schluss: Panasonic mit dem roten Knopf aus, dann den Fernseher mit dem roten LG-Knopf aus.", bild: "bilder/pana-ein.jpg" },
            { text: "Wenn du ganz fertig bist: Auf der kleinen weißen Fernbedienung bei ALL auf OFF drücken. Dann ist überall der Strom aus.", bild: "bilder/strom-aus.jpg" }
          ]
        }
      ]
    },
    {
      id: "computer",
      bild: "bilder/kachel-computer.jpg",
      titel: "Computer",
      icon: "computer",
      farbe: "#2f7d4f",
      anleitungen: [
        {
          id: "pc-einschalten",
          titel: "Computer einschalten",
          untertitel: "Und wieder ausschalten",
          entwurf: true,
          schritte: [
            { text: "Drücke den runden Knopf am Computer einmal kurz.", tipp: "Nur kurz drücken, nicht festhalten." },
            { text: "Warte, bis du das Bild mit den kleinen Bildchen siehst. Das kann eine Minute dauern." },
            { text: "Zum Ausschalten: Klicke unten links auf das Fenster-Zeichen." },
            { text: "Klicke auf den Knopf mit dem Kreis und Strich, dann auf Herunterfahren." }
          ]
        },
        {
          id: "pc-superillu-drucken",
          titel: "Etwas von der SUPERillu ausdrucken",
          untertitel: "Zum Beispiel ein Rätsel oder ein Rezept",
          entwurf: true,
          schritte: [
            { text: "Schalte den Drucker ein. Der Knopf ist vorne oder oben am Drucker." },
            { text: "Ist Papier im Drucker? Wenn nicht, lege ein paar Blätter in das Fach." },
            { text: "Öffne am Computer die Seite der SUPERillu mit einem Doppelklick auf das Bild auf dem Bildschirm." },
            { text: "Suche die Seite, die du drucken möchtest." },
            { text: "Halte die Taste Strg gedrückt und drücke dann einmal die Taste P.", tipp: "Strg ist ganz unten links auf der Tastatur." },
            { text: "Es öffnet sich ein Fenster. Klicke auf den Knopf Drucken." },
            { text: "Warte einen Moment. Das Blatt kommt vorne aus dem Drucker." }
          ]
        }
      ]
    }
  ],

  /* Große Knöpfe auf der Startseite, die direkt eine Internetseite öffnen. */
  links: [
    {
      titel: "SUPERillu lesen",
      url: "https://superillu-epaper.de/",
      bild: "bilder/kachel-superillu.jpg",
      icon: "zeitung",
      farbe: "#c8323c"
    },
    {
      titel: "Sächsische Zeitung lesen",
      url: "https://epaper.saechsische.de/",
      bild: "bilder/kachel-sz.jpg",
      icon: "zeitung",
      farbe: "#0f6b74"
    }
  ]
};
