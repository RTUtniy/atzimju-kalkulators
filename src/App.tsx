import { useState } from 'react'
import { PageContext } from './contexts/pageContext.tsx';
import { UniContext } from './contexts/uniContext.tsx';
import Header from './header.tsx'
import Content from './content.tsx';

function App() {
	const [page, pageSetter] = useState("home");
	/**
	 * There exists only 4 pages: "home" page (*uni*versity picker),
	 * live "code" calculator page, "ready" calculator list page, "calc"ulator page.
	 */

	const [uni, uniSetter] = useState("RTU");
	/**
	 * Only Rīgas Tehniskā universitāte calculators are supported now
	 */

	return (
		<PageContext.Provider value={{page, pageSetter}}>
			<UniContext.Provider value={{uni, uniSetter}}>
				<Header/>
				<Content/>
			</UniContext.Provider>
		</PageContext.Provider>
	)
}

export default App
