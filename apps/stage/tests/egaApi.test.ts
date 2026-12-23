import type * as EgaApi from '@/global/services/egaApi';

const STATIC_DATA_URL = '/data/ega-studies.json';

const mockDatasets = [
	{
		accession_id: 'EGAD00001000001',
		title: 'ALS Dataset 1',
		description: null,
		dataset_types: ['Genomic'],
		technologies: ['Whole Genome Sequencing'],
		num_samples: 100,
		access_type: 'controlled',
		is_in_beacon: false,
		is_released: true,
		released_date: '2020-01-01',
		is_deprecated: false,
		policy_accession_id: 'EGAP00001000001',
	},
];

const mockStudy = {
	accession_id: 'EGAS00001000001',
	title: 'ALS Study 1',
	abstract: 'An ALS study abstract.',
	description: null,
	study_type: 'Case-Control',
	pubmed_ids: null,
	external_links: null,
	is_released: true,
	released_date: '2020-01-01',
	is_deprecated: false,
};

// Shape of public/data/ega-studies.json: each study carries its datasets
const mockStaticData = [{ ...mockStudy, datasets: mockDatasets }];

const okResponse = () => ({ ok: true, json: async () => mockStaticData });
const errorResponse = () => ({ ok: false, status: 404, statusText: 'Not Found' });

// egaApi caches the static file at module level, so each test loads a fresh copy of the module
let egaApi: typeof EgaApi;

beforeEach(() => {
	global.fetch = jest.fn();
	jest.isolateModules(() => {
		egaApi = require('@/global/services/egaApi');
	});
});

afterEach(() => {
	jest.resetAllMocks();
});

describe('fetchAlsStudies', () => {
	it('returns studies without their datasets', async () => {
		(global.fetch as jest.Mock).mockResolvedValueOnce(okResponse());

		const result = await egaApi.fetchAlsStudies();

		expect(global.fetch).toHaveBeenCalledWith(STATIC_DATA_URL);
		expect(result).toEqual([mockStudy]);
	});

	it('throws on non-ok response', async () => {
		(global.fetch as jest.Mock).mockResolvedValueOnce(errorResponse());

		await expect(egaApi.fetchAlsStudies()).rejects.toThrow('EGA static data error: 404 Not Found');
	});
});

describe('fetchStudyDatasets', () => {
	it('returns the datasets of the requested study', async () => {
		(global.fetch as jest.Mock).mockResolvedValueOnce(okResponse());

		const result = await egaApi.fetchStudyDatasets('EGAS00001000001');

		expect(global.fetch).toHaveBeenCalledWith(STATIC_DATA_URL);
		expect(result).toEqual(mockDatasets);
	});

	it('returns an empty array for an unknown study', async () => {
		(global.fetch as jest.Mock).mockResolvedValueOnce(okResponse());

		const result = await egaApi.fetchStudyDatasets('EGAS99999999999');

		expect(result).toEqual([]);
	});

	it('throws on non-ok response', async () => {
		(global.fetch as jest.Mock).mockResolvedValueOnce(errorResponse());

		await expect(egaApi.fetchStudyDatasets('EGAS00001000001')).rejects.toThrow(
			'EGA static data error: 404 Not Found',
		);
	});
});

describe('static data cache', () => {
	it('fetches the static file only once for concurrent and later calls', async () => {
		(global.fetch as jest.Mock).mockResolvedValue(okResponse());

		await Promise.all([egaApi.fetchAlsStudies(), egaApi.fetchStudyDatasets('EGAS00001000001')]);
		await egaApi.fetchAlsStudies();

		expect(global.fetch).toHaveBeenCalledTimes(1);
	});

	it('retries after a failed load instead of caching the error', async () => {
		(global.fetch as jest.Mock).mockResolvedValueOnce(errorResponse()).mockResolvedValueOnce(okResponse());

		await expect(egaApi.fetchAlsStudies()).rejects.toThrow('EGA static data error: 404 Not Found');
		const result = await egaApi.fetchAlsStudies();

		expect(global.fetch).toHaveBeenCalledTimes(2);
		expect(result).toEqual([mockStudy]);
	});
});
