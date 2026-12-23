import { AppContext } from 'next/app';
import Root from '../components/Root';
import { PageWithConfig } from '../global/utils/pages/types';

const DMSApp = ({ Component, pageProps }: { Component: PageWithConfig; pageProps: { [k: string]: any } }) => {
	return (
		<Root>
			<Component {...pageProps} />
		</Root>
	);
};

DMSApp.getInitialProps = async ({ ctx, Component }: AppContext & { Component: PageWithConfig }) => {
	let pageProps = {};

	// Safely handle getInitialProps if it exists
	if (Component.getInitialProps) {
		try {
			pageProps = await Component.getInitialProps({ ...ctx });
		} catch (error) {
			console.error('Error in getInitialProps:', error);
		}
	}

	return { pageProps };
};

export default DMSApp;
