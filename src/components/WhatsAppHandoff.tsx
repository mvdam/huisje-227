export default function WhatsAppHandoff({ url }: { url: string }) {
  return (
    <p role="status">
      Je bericht staat klaar. Controleer het in WhatsApp en druk daar op Verzenden.
      Er is nog geen verzending of boeking bevestigd. WhatsApp niet geopend?{" "}
      <a href={url} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>.
      Je kunt ons ook bellen of mailen via de contactgegevens op deze pagina.
    </p>
  );
}
