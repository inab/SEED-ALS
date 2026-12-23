/*
 *
 * Copyright (c) 2022 The Ontario Institute for Cancer Research. All rights reserved
 *
 *  This program and the accompanying materials are made available under the terms of
 *  the GNU Affero General Public License v3.0. You should have received a copy of the
 *  GNU Affero General Public License along with this program.
 *   If not, see <http://www.gnu.org/licenses/>.
 *
 *  THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY
 *  EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
 *  OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT
 *  SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT,
 *  INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED
 *  TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS;
 *  OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER
 *  IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN
 *  ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 */

export enum INTERNAL_PATHS {
	HOME = '/home',
	ALS_OVERVIEW = '/als-overview',
	EGA_EXPLORER = '/ega-explorer',
	DISEASE_MODEL = '/disease-model',
	DATA_SOURCES = '/data-sources',
	ABOUT = '/about',
}

// Monarch Initiative API
export const MONARCH_API_BASE_URL = 'https://api-v3.monarchinitiative.org/v3/api';
export const ALS_MONDO_ID = 'MONDO:0004976';

// EGA Metadata API
export const EGA_API_BASE_URL = 'https://metadata.ega-archive.org';
export const ALS_EGA_KEYWORDS = ['als', 'amyotrophic', 'motor neuron disease'];

// Predefined list of ALS-related study accession IDs from EGA.
// Maintained automatically by the GitHub Actions workflow (.github/workflows/update-ega-als-ids.yml).
export const ALS_EGA_ACCESSION_IDS: string[] = [
	'EGAS00001002439',
	'EGAS00001002462',
	'EGAS00001002473',
	'EGAS00001002598',
	'EGAS00001003295',
	'EGAS00001003383',
	'EGAS00001004286',
	'EGAS00001004587',
	'EGAS00001005220',
	'EGAS00001005879',
	'EGAS00001005880',
	'EGAS00001005881',
	'EGAS00001006138',
	'EGAS00001006675',
	'EGAS00001006711',
	'EGAS00001007318',
	'EGAS00001008053',
	'EGAS50000000575',
	'EGAS50000000908',
	'EGAS50000000909',
	'EGAS50000001019',
	'EGAS50000001267',
	'EGAS50000001562',
	'EGAS50000001563',
	'EGAS50000001566',
];

export enum ALS_ASSOCIATION_CATEGORIES {
	CAUSAL_GENE_TO_DISEASE = 'biolink:CausalGeneToDiseaseAssociation',
	CORRELATED_GENE_TO_DISEASE = 'biolink:CorrelatedGeneToDiseaseAssociation',
	DISEASE_TO_PHENOTYPE = 'biolink:DiseaseToPhenotypicFeatureAssociation',
	GENE_TO_PHENOTYPE = 'biolink:GeneToPhenotypicFeatureAssociation',
	GENOTYPE_TO_DISEASE = 'biolink:GenotypeToDiseaseAssociation',
	DISEASE_TO_GENETIC_INHERITANCE = 'biolink:DiseaseOrPhenotypicFeatureToGeneticInheritanceAssociation',
}
