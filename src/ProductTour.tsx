import GuidedTour, { type Stop } from './GuidedTour';

function stops(it: boolean): Stop[] {
  const t = (en: string, italian: string) => (it ? italian : en);
  return [
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'stock',
      title: t('Check stock levels', 'Controlla le scorte'),
      text: t(
        'Available units and inventory value give two views of the warehouse. Low and empty stock counts flag products that need attention.',
        'Quantità disponibili e valore descrivono il magazzino. I conteggi delle scorte basse o esaurite segnalano i prodotti da esaminare.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'scope',
      title: t('Focus on one warehouse', 'Seleziona il magazzino'),
      text: t(
        'Choose one location or all warehouses to check supply where it matters for the next order.',
        'Scegli una sede o tutti i magazzini per verificare le disponibilità per il prossimo ordine.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'find',
      title: t('Locate a record', 'Trova una scheda'),
      text: t(
        'Search by product, partner or order to open the related record without going through each register.',
        'Cerca prodotti, partner o ordini per aprire la scheda senza passare dai singoli registri.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'notice',
      title: t('Check stock alerts', 'Controlla gli avvisi'),
      text: t(
        'The bell summarizes products running low or already out of stock and links to the product list.',
        'La campanella riepiloga gli articoli in esaurimento o esauriti e rimanda all’elenco prodotti.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'flow',
      title: t('Compare stock flows', 'Confronta i flussi'),
      text: t(
        'Check arrivals and departures over time. The category breakdown shows where inventory value is concentrated.',
        'Controlla entrate e uscite nel tempo. La ripartizione per categoria mostra dove si concentra il valore delle scorte.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'reorder',
      title: t('Prioritise replenishment', 'Dai priorità ai riordini'),
      text: t(
        'A buyer can use the SKU and available quantity to investigate a shortage before raising a purchase order.',
        'Il codice articolo e la quantità disponibile permettono di verificare una carenza prima di emettere un ordine.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'space',
      title: t('Plan for arrivals', 'Pianifica gli arrivi'),
      text: t(
        'Compare warehouse utilization and the status of purchase orders before deciding where to receive goods.',
        'Confronta utilizzo dei magazzini e stato degli acquisti prima di decidere dove ricevere la merce.',
      ),
    },
    {
      chapter: t('Products', 'Prodotti'),
      target: 'products',
      title: t('Manage the catalogue', 'Gestisci il catalogo'),
      text: t(
        'Filter, sort and export the product list, or create a new SKU for the purchasing team.',
        'Filtra, ordina ed esporta i prodotti o crea un nuovo codice per l’ufficio acquisti.',
      ),
    },
    {
      chapter: t('Products', 'Prodotti'),
      target: 'productForm',
      title: t('Define a product', 'Definisci un articolo'),
      text: t(
        'Set identifying details, supplier, cost, selling price and reorder point so purchasing and sales use the same record.',
        'Indica dati identificativi, fornitore, costo, prezzo e soglia di riordino per condividere la scheda tra acquisti e vendite.',
      ),
    },
    {
      chapter: t('Products', 'Prodotti'),
      target: 'locations',
      title: t('Check other locations', 'Confronta i magazzini'),
      text: t(
        'Available and reserved units are shown separately at each warehouse. A buyer can check whether stock elsewhere could cover demand.',
        'Le quantità disponibili e riservate sono separate per sede. Si può valutare se le scorte altrove coprono la domanda.',
      ),
    },
    {
      chapter: t('Products', 'Prodotti'),
      target: 'productActions',
      title: t('Maintain an item', 'Aggiorna un articolo'),
      text: t(
        'Trace linked orders, edit details or adjust stock here. Archiving an item asks for confirmation.',
        'Consulta gli ordini collegati, modifica i dati o rettifica le scorte. L’archiviazione richiede conferma.',
      ),
    },
    {
      chapter: t('Warehouses', 'Magazzini'),
      target: 'warehouses',
      title: t('Compare sites', 'Confronta le sedi'),
      text: t(
        'Each card summarizes a location. Open a warehouse to review capacity, products and stock activity.',
        'Ogni scheda riassume una sede. Apri un magazzino per esaminare capacità, prodotti e movimenti.',
      ),
    },
    {
      chapter: t('Warehouses', 'Magazzini'),
      target: 'warehouse',
      title: t('Inspect a location', 'Analizza una sede'),
      text: t(
        'Review totals for this site, then use the category, product and movement details to investigate a difference.',
        'Controlla i totali della sede e approfondisci eventuali differenze per categoria, prodotto e movimento.',
      ),
    },
    {
      chapter: t('Warehouses', 'Magazzini'),
      target: 'transfer',
      title: t('Move stock between sites', 'Trasferisci le scorte'),
      text: t(
        'Select the product, source, destination and quantity. A transfer moves units between warehouses.',
        'Scegli prodotto, origine, destinazione e quantità. Il trasferimento sposta le unità fra due magazzini.',
      ),
    },
    {
      chapter: t('Warehouses', 'Magazzini'),
      target: 'adjust',
      title: t('Reconcile a stock count', 'Rettifica un conteggio'),
      text: t(
        'Use an adjustment to record a count difference at one site and document the reason for the change.',
        'Registra la differenza riscontrata in un magazzino e indica il motivo della rettifica.',
      ),
    },
    {
      chapter: t('Purchasing', 'Acquisti'),
      target: 'supplier',
      title: t('Review supplier terms', 'Valuta il fornitore'),
      text: t(
        'Add or edit supplier contacts and terms. Check lead time, delivery performance and earlier orders before reordering.',
        'Gestisci contatti e condizioni. Verifica tempi, puntualità e ordini precedenti prima di riordinare.',
      ),
    },
    {
      chapter: t('Purchasing', 'Acquisti'),
      target: 'buy',
      title: t('Prepare a purchase', 'Prepara un acquisto'),
      text: t(
        'Choose the supplier and warehouse, then add product lines with quantities and costs. A draft can be edited before confirmation.',
        'Scegli fornitore e magazzino, poi aggiungi righe con quantità e costi. Puoi modificare la bozza prima della conferma.',
      ),
    },
    {
      chapter: t('Purchasing', 'Acquisti'),
      target: 'purchase',
      title: t('Track an inbound order', 'Segui un ordine in arrivo'),
      text: t(
        'The purchase order shows the receiving warehouse, expected delivery and order total. Line items below distinguish ordered and received units.',
        'L’ordine mostra magazzino, consegna prevista e totale. Le righe distinguono quantità ordinate e ricevute.',
      ),
    },
    {
      chapter: t('Purchasing', 'Acquisti'),
      target: 'timeline',
      title: t('Follow an order’s history', 'Verifica lo storico'),
      text: t(
        'Check the activity log for earlier receipts. Order controls include printing and cancellation while eligible.',
        'Consulta le ricezioni precedenti nel registro attività. Puoi stampare l’ordine e annullarlo quando lo stato lo permette.',
      ),
    },
    {
      chapter: t('Purchasing', 'Acquisti'),
      target: 'receipt',
      title: t('Receive a partial delivery', 'Ricevi una consegna parziale'),
      text: t(
        'The receiving team enters only what arrived against the outstanding balance. This example leaves stock and the order unchanged.',
        'Si registra solo quanto arrivato rispetto al saldo da ricevere. Questo esempio lascia inalterati ordine e scorte.',
      ),
    },
    {
      chapter: t('Purchasing', 'Acquisti'),
      target: 'ledger',
      title: t('Trace a stock change', 'Risali alla variazione'),
      text: t(
        'A movement reference connects inventory changes to the source transaction. Filter by warehouse, product or movement type to investigate a discrepancy.',
        'Il riferimento collega ogni movimento alla sua origine. I filtri per magazzino, prodotto e tipo aiutano a indagare le differenze.',
      ),
    },
    {
      chapter: t('Sales', 'Vendite'),
      target: 'customer',
      title: t('Prepare a delivery', 'Prepara la consegna'),
      text: t(
        'Create or edit a customer, check the delivery address and terms, then review the order history and completed sales.',
        'Crea o modifica un cliente, verifica indirizzo e condizioni, poi consulta lo storico e le vendite concluse.',
      ),
    },
    {
      chapter: t('Sales', 'Vendite'),
      target: 'sale',
      title: t('Price a sales order', 'Calcola la vendita'),
      text: t(
        'Choose a customer and fulfillment site. Review line prices, tax and total before confirming a draft to reserve units.',
        'Scegli cliente e magazzino. Controlla prezzi, imposte e totale prima di confermare la bozza e riservare le unità.',
      ),
    },
    {
      chapter: t('Sales', 'Vendite'),
      target: 'dispatch',
      title: t('Dispatch reserved units', 'Spedisci le unità'),
      text: t(
        'Dispatch reduces physical and reserved stock together. Completion then closes the order. Cancelling before dispatch releases the reservation.',
        'La spedizione riduce scorte fisiche e riservate. Il completamento chiude l’ordine. Annullando prima della spedizione si libera la riserva.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'reports',
      title: t('Choose a stock report', 'Scegli un rapporto'),
      text: t(
        'Review valuation by site or category, products to reorder and movement history in the stock reports.',
        'Consulta valore per sede o categoria, articoli da riordinare e storico dei movimenti nei rapporti di magazzino.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'valuation',
      title: t('Compare stock value', 'Confronta il valore'),
      text: t(
        'The valuation report shows how inventory value is distributed across warehouses. Buyers can export the figures for their next stock review.',
        'Il rapporto mostra il valore delle scorte per magazzino. I dati si possono esportare per la prossima verifica.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'period',
      title: t('Analyze orders', 'Analizza gli ordini'),
      text: t(
        'Set the dates and category for the analysis. Compare purchasing and sales performance or review spend by supplier.',
        'Scegli periodo e categoria. Confronta acquisti e vendite o esamina la spesa per fornitore.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'dispatched',
      title: t('Identify frequent shipments', 'Individua le spedizioni frequenti'),
      text: t(
        'Review products dispatched most frequently and export the results for the next replenishment review.',
        'Controlla gli articoli spediti più spesso ed esporta i risultati per la prossima verifica dei riordini.',
      ),
    },
    {
      chapter: t('Preferences', 'Preferenze'),
      target: 'company',
      title: t('Configure order defaults', 'Configura gli ordini'),
      text: t(
        'Set the company name, language, dates, default warehouse and tax rate used to prepare orders.',
        'Imposta azienda, lingua, date, magazzino predefinito e aliquota per la preparazione degli ordini.',
      ),
    },
    {
      chapter: t('Preferences', 'Preferenze'),
      target: 'settings',
      title: t('Manage local data', 'Gestisci i dati locali'),
      text: t(
        'Choose whether to receive stock notifications. Resetting the local demo requires confirmation and discards local changes.',
        'Scegli se ricevere avvisi sulle scorte. Il ripristino della demo richiede conferma ed elimina le modifiche locali.',
      ),
    },
  ];
}

const english = stops(false),
  italian = stops(true);
export function ProductTour({
  it,
  visit,
  compact,
}: {
  it: boolean;
  visit: (step: Stop | null) => void;
  compact?: boolean;
}) {
  return (
    <GuidedTour
      compact={compact}
      name="STOXT"
      italian={it}
      visit={visit}
      steps={it ? italian : english}
      intro={
        it
          ? 'Segui le scorte tra acquisti, trasferimenti e vendite o scegli una funzione qui sopra. Le quantità rimangono invariate.'
          : 'Follow stock through purchasing, transfers and sales, or choose a feature above. The tour leaves quantities unchanged.'
      }
    />
  );
}
