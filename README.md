# SEED-ALS Portal

Web portal developed by the [Barcelona Supercomputing Center (BSC)](https://www.bsc.es/) as part of the SEED-ALS project.

It is a reference portal on **Amyotrophic Lateral Sclerosis (ALS)**. It brings together biomedical knowledge about the disease, public metadata of ALS genomic studies and, in the future, the results of the project's machine learning analyses.

- **Portal**: https://seed-als.bsc.es/
- **Project website**: https://seed-als.es/

## Sections

| Section | Content |
|---------|---------|
| **ALS Overview** | Disease description, phenotypes, genes, disease models and disease hierarchy |
| **EGA Explorer** | Searchable table of public ALS studies and their datasets, with links to EGA to request access |
| **Disease Model** | Interactive protein–protein interaction network of ALS-associated genes (temporary placeholder until the machine learning results are available) |
| **Data Sources** | Description of the data sources and their access model |
| **About** | Project, team, funding and contact information |

## Data sources

| Source | Data | How the portal gets it |
|--------|------|------------------------|
| [Monarch Initiative](https://monarchinitiative.org/) | Disease, phenotype, gene and model associations | Live requests to the Monarch API from the browser |
| [European Genome-phenome Archive (EGA)](https://ega-archive.org/) | Public metadata of ALS studies and datasets | Static file `apps/stage/public/data/ega-studies.json` |
| [BioGRID](https://thebiogrid.org/) | Human protein–protein interactions | Static file `apps/stage/public/data/ppi-network.json` |

The portal only shows public data. It does not store or give access to controlled-access data.

## Deployment

### With Docker

Requires Docker with Docker Compose, and `make`.

```bash
git clone https://github.com/inab/SEED-ALS.git
cd SEED-ALS
```

| Environment | Start | Stop |
|-------------|-------|------|
| Development | `make dev-up` | `make dev-down` |
| Production | `make prod-up` | `make prod-down` |

The portal is available on port 3000 (http://localhost:3000). Run `make help` to see all the available commands.

### With Node.js

Requires Node.js 24. This option reloads the page when the code changes.

```bash
cd apps/stage
npm install
npm run dev
```

### Tests

```bash
cd apps/stage
npm test
```

## Updating the data

Run these commands from the root of the repository, then commit the updated files.

### EGA studies

The studies shown in the portal are listed in `ALS_EGA_ACCESSION_IDS`, in `apps/stage/global/utils/constants.ts`.

1. Look for new or removed ALS studies in EGA:

   ```bash
   node .github/scripts/update-ega-als-ids.js
   ```

2. Review the results and update `ALS_EGA_ACCESSION_IDS`.
3. Regenerate `ega-studies.json`:

   ```bash
   node .github/scripts/generate-ega-static-data.js
   ```

### Protein–protein interaction network

1. Download `BIOGRID-ORGANISM-Homo_sapiens-LATEST.tab2.zip` from [BioGRID](https://downloads.thebiogrid.org/BioGRID/Latest-Release/) and unzip it.
2. Regenerate `ppi-network.json`:

   ```bash
   node scripts/biogrid/preprocess-ppi.mjs <path-to-biogrid-file.txt>
   ```

## Repository structure

| Path | Content |
|------|---------|
| `apps/stage/` | Web portal (Next.js, React, TypeScript, Emotion) |
| `apps/stage/public/data/` | Static data files (EGA and BioGRID) |
| `scripts/biogrid/` | Script that generates the interaction network |
| `.github/` | Scripts and workflow to update the EGA data |
| `docker-compose.yml`, `docker-compose.prod.yml` | Local and production deployments |

## License

Distributed under the [GNU Affero General Public License v3.0](LICENCE).

The portal is built on [Stage](https://github.com/overture-stack/stage), the web portal of the [Overture](https://www.overture.bio/) platform.
