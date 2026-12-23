import Home from '@/components/pages/home';
import { createPage } from '../../global/utils/pages';

const HomePage = createPage({
	getInitialProps: async ({ query }) => {
		return { query };
	},
})(() => {
	return <Home />;
});

export default HomePage;
