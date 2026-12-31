# 011 Barcode labels and hardware

**Status:** Draft | **Prefix:** LBL | **Depends on:** 002, 003

The app runs in a browser, so printing uses the browser's print dialog unless the PC is set up for silent printing. Direct device control depends on the browser.

## User stories

### Story 1: Plug in and bill (P1)
1. **Given** a USB scanner and an 80 mm printer, **When** I choose 80 mm paper and press Test, **Then** a sample bill prints and scanned codes enter the billing screen.

### Story 2: Label new stock (P1)
1. **Given** a purchase of 24 units, **When** I print labels, **Then** 24 labels print with name, price, MRP and a barcode that scans.

### Story 3: Sell by weight (P2)
1. **Given** a connected scale, **When** I choose tomatoes, **Then** the live weight fills the quantity once it is stable.

## Requirements

- **LBL-01** [R1] Work with keyboard-type USB and Bluetooth barcode scanners.
- **LBL-02** [R1] Print to 58 mm and 80 mm thermal printers and to normal A4/A5 printers.
- **LBL-03** [R1] Remember the paper size per counter and document, and document how to set up silent printing.
- **LBL-04** [R2] Open a cash drawer through the printer, and log openings without a sale.
- **LBL-05** [R1] Print barcode labels on common roll and A4 sheet sizes, with preview and quantity.
- **LBL-06** [R1] Support Code 128 and EAN-13.
- **LBL-07** [R1] Provide ready label layouts with name, price, MRP, code and shop name.
- **LBL-08** [R2] Design labels by placing fields, text, logo and barcode.
- **LBL-09** [R2] Provide garment, footwear, jewellery and shelf-tag layouts with size, colour, batch and expiry.
- **LBL-10** [R2] Read weight from supported scales, and import and export item lists for label-printing scales.
- **LBL-11** [R2] Show the bill on a customer-facing display.
- **LBL-12** [R2] Publish a list of tested devices with setup guides.

## Edge cases

- The printer is out of paper, switched off or renamed by Windows.
- The scanner adds extra characters or uses a different keyboard layout.
- The scale disconnects during a sale: allow manual weight if permitted.

## Key entities

Device profile, Printer mapping, Label template, Scale profile

## Success criteria

- **SC-1** A thermal bill starts printing within 2 seconds of completion.
- **SC-2** At least 99 of 100 printed labels scan at the first attempt.
