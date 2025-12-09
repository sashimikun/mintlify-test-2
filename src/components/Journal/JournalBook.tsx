import React from 'react';
import HTMLFlipBook from 'react-pageflip';
import { Page, PageCover } from './Page';

interface JournalBookProps {
    children: React.ReactNode; // Or handle pages differently
}

const JournalBook: React.FC = () => {
    // We need to cast the HTMLFlipBook to any because of type definition issues in some versions
    // or correct the props. The library is a bit tricky with Typescript sometimes.
    const FlipBook = HTMLFlipBook as any;

    return (
        <div className="relative flex items-center justify-center h-full w-full max-h-[800px] max-w-[1200px]">
            <FlipBook
                width={450}
                height={600}
                size="fixed"
                minWidth={315}
                maxWidth={1000}
                minHeight={400}
                maxHeight={1533}
                maxShadowOpacity={0.5}
                showCover={true}
                mobileScrollSupport={true}
                className="shadow-2xl"
                style={{ margin: '0 auto' }}
            >
                <PageCover>BOOK COVER</PageCover>

                {/* Left Page 1: Content */}
                <Page number={1}>
                     <div className="flex flex-col h-full font-handwriting">
                        <header className="border-b-2 border-gray-300 pb-2 mb-4 flex justify-between items-end">
                            <h2 className="text-3xl font-bold text-gray-700">Daily Journal</h2>
                            <span className="text-sm text-gray-500">Vol. 1</span>
                        </header>

                        <section className="mb-6">
                            <h3 className="text-xl font-serif font-bold text-gray-800 mb-2 uppercase tracking-wide">Goal of the day</h3>
                            <div className="bg-yellow-50 p-4 border border-yellow-100 rounded shadow-sm rotate-1">
                                <p className="text-lg text-gray-700 italic">"Finish the prototype for the new client dashboard."</p>
                            </div>
                        </section>

                        <section className="flex-1 relative">
                             <h3 className="text-xl font-serif font-bold text-gray-800 mb-2 uppercase tracking-wide">Notes</h3>
                             <div className="lined-paper w-full h-full text-lg leading-6 text-gray-600 p-1">
                                <p>Today started a bit slow, but I managed to get back on track.</p>
                                <p>Meeting at 10 AM went well.</p>
                                <p>Need to remember to buy milk.</p>
                                <p>The weather is surprisingly nice today.</p>
                             </div>
                        </section>
                     </div>
                </Page>

                {/* Right Page 1: Content */}
                <Page number={2}>
                    <div className="flex flex-col h-full font-handwriting">
                        <header className="border-b-2 border-gray-300 pb-2 mb-6 flex justify-end">
                             <div className="border border-gray-400 px-4 py-1 rounded-full text-gray-600 bg-white shadow-inner">
                                Date: <span className="font-bold">June 14, 2024</span>
                             </div>
                        </header>

                        <section className="mb-8">
                             <h3 className="text-xl font-serif font-bold text-gray-800 mb-3 uppercase tracking-wide">Gratitude</h3>
                             <div className="space-y-3">
                                <div className="flex items-center space-x-2">
                                    <span className="text-accent-gold text-2xl">•</span>
                                    <p className="border-b border-gray-300 w-full pb-1 text-gray-600">Morning coffee on the balcony.</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-accent-gold text-2xl">•</span>
                                    <p className="border-b border-gray-300 w-full pb-1 text-gray-600">A call from an old friend.</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-accent-gold text-2xl">•</span>
                                    <p className="border-b border-gray-300 w-full pb-1 text-gray-600">Completing the difficult bug fix.</p>
                                </div>
                             </div>
                        </section>

                        <section className="flex-1">
                            <h3 className="text-xl font-serif font-bold text-gray-800 mb-3 uppercase tracking-wide">Tasks</h3>
                             <ul className="space-y-4">
                                <li className="flex items-start space-x-3">
                                    <input type="checkbox" className="mt-1 h-5 w-5 text-gray-600 rounded focus:ring-gray-500 border-gray-300" defaultChecked />
                                    <span className="text-lg text-gray-500 line-through">Review PRs</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <input type="checkbox" className="mt-1 h-5 w-5 text-gray-600 rounded focus:ring-gray-500 border-gray-300" />
                                    <span className="text-lg text-gray-700">Update documentation</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <input type="checkbox" className="mt-1 h-5 w-5 text-gray-600 rounded focus:ring-gray-500 border-gray-300" />
                                    <span className="text-lg text-gray-700">Team sync at 3 PM</span>
                                </li>
                                <li className="flex items-start space-x-3">
                                    <input type="checkbox" className="mt-1 h-5 w-5 text-gray-600 rounded focus:ring-gray-500 border-gray-300" />
                                    <span className="text-lg text-gray-700">Gym session</span>
                                </li>
                             </ul>
                        </section>
                    </div>
                </Page>

                 {/* Left Page 2: Content */}
                 <Page number={3}>
                     <div className="flex flex-col h-full font-handwriting">
                        <header className="border-b-2 border-gray-300 pb-2 mb-4 flex justify-between items-end">
                            <h2 className="text-3xl font-bold text-gray-700">Daily Journal</h2>
                            <span className="text-sm text-gray-500">Vol. 1</span>
                        </header>
                         <section className="flex-1 relative">
                             <div className="lined-paper w-full h-full text-lg leading-6 text-gray-600 p-1">
                                <p>Another blank page for tomorrow...</p>
                             </div>
                        </section>
                     </div>
                </Page>
                 {/* Right Page 2: Content */}
                 <Page number={4}>
                     <div className="flex flex-col h-full font-handwriting">
                        <header className="border-b-2 border-gray-300 pb-2 mb-6 flex justify-end">
                             <div className="border border-gray-400 px-4 py-1 rounded-full text-gray-600 bg-white shadow-inner">
                                Date: <span className="font-bold text-transparent bg-gray-200 rounded">June 15, 2024</span>
                             </div>
                        </header>
                         <section className="flex-1 relative">
                            <p className="text-center text-gray-400 mt-20">Blank</p>
                         </section>
                     </div>
                </Page>

                <PageCover>THE END</PageCover>
            </FlipBook>
        </div>
    );
};

export default JournalBook;
