# 002 Product catalogue

**Status:** Draft | **Prefix:** CAT | **Depends on:** 001 | **Open question:** C-02

## User stories

### Story 1: Add products quickly (P1)
As an owner, I add an item with only the essentials so that I can start selling.
1. **Given** the new product form, **When** I enter name, unit, selling price and tax rate, **Then** the item saves and can be billed at once.
2. **Given** a barcode already used by another item, **When** I save, **Then** I see which item uses it and the save is refused.

### Story 2: Load an existing list (P1)
1. **Given** a spreadsheet of 5,000 items with 20 errors, **When** I import it, **Then** I see the 20 rows with reasons before anything is saved, and can import the valid rows.
2. **Given** an import I regret, **When** I undo it before any item is used, **Then** all its items are removed.

### Story 3: Change many items at once (P1)
1. **Given** a filtered list, **When** I raise the selling price by 5%, **Then** I preview old and new prices before applying, and the change is logged.

### Story 4: Sell sizes and colours (P2)
1. **Given** a shirt in 3 sizes and 4 colours, **When** I create variants, **Then** 12 items exist, each with its own barcode, price and stock.

## Requirements

- **CAT-01** [R1] Store name, short name, item code, category, subcategory, brand, unit, HSN code, tax rate, notes, image and active status.
- **CAT-02** [R1] Store purchase, retail and wholesale prices, MRP and minimum selling price.
- **CAT-03** [R1] Mark each price as tax-inclusive or tax-exclusive.
- **CAT-04** [R1] Allow several barcodes per item, unique within the business.
- **CAT-05** [R1] Generate internal barcodes from a configurable sequence.
- **CAT-06** [R1] Define units with decimal rules, such as kg to 3 places and pieces to none.
- **CAT-07** [R1] Manage categories, subcategories, brands and units.
- **CAT-08** [R1] Search by name, code or barcode, and filter by category, brand, supplier, stock level and status.
- **CAT-09** [R1] Edit many items in a grid with preview, validation and undo.
- **CAT-10** [R1] Import and export items by Excel or CSV, using a supplied template.
- **CAT-11** [R1] Keep price history with date and user.
- **CAT-12** [R1] Deactivate used items instead of deleting them.
- **CAT-13** [R1] Warn when a selling price is above MRP or below cost.
- **CAT-14** [R2] Create variants from attributes such as size, colour and design.
- **CAT-15** [R2] Buy in one unit and sell in another, such as a box of 12 pieces.
- **CAT-16** [R2] Build combo packs that reduce the stock of each component.
- **CAT-17** [R2] Mark items as batch-tracked, expiry-tracked or serial-tracked.
- **CAT-18** [R2] Create service items that have no stock.
- **CAT-19** [R2] Link items to suppliers, with the supplier's own code and price.

## Edge cases

- The same product arrives with a new MRP while old stock is on the shelf.
- A unit cannot change after the item has transactions.
- Barcodes with leading zeros survive an Excel import.

## Key entities

Item, Variant, Category, Brand, Unit, Unit conversion, Barcode, Price, Combo component

## Success criteria

- **SC-1** Search returns results within 200 ms with 100,000 items on the reference PC.
- **SC-2** An import of 10,000 rows completes within 2 minutes.
