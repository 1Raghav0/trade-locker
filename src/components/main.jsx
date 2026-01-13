import { Group, Panel, Separator } from "react-resizable-panels"
import TradingViewWidget from './TradingViewWidget';
import TradingInstruments from './TradingInstruments..jsx';

const main = () => {
  return (
    <>
    <Group direction="horizontal" className='min-h-[300px] h-full w-full rounded-2xl overflow-hidden'>
      <Panel defaultSize={70}>
        <TradingViewWidget className='' />
      </Panel>
      <Separator className="mx-4"/>
      <Panel defaultSize={30}>
        <TradingInstruments />
      </Panel>
    </Group>
    </>
  )
}

export default main