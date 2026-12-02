import Code from '@components/text/Code';
import CodeBlock from '@components/text/CodeBlock';
import Glow from '@components/text/Glow';
import Hidden from '@components/text/Hidden';

export const part1Description = (<>
    <p>"So, you know how we've been having such bad weather?" The Elf's hat is almost blown off her head as she leads you further into the outskirts of the North Pole complex. "The planes haven't been able to fly for a while, which means we're getting quite low on supplies. If we don't get new parts soon, we won't have time to make all the <Glow>presents for Christmas</Glow>!"</p><br />
    <p>She leads you around a corner and toward a building you've never been inside. "Of course, we haven't always used planes." You almost trip over a long piece of metal as she slowly pushes open a rusty door on the side of the building. It takes your vision a few moments to adjust to the darkness; at first, all you can make out is dust and cobwebs.</p><br />
    <p>"That brings us to our backup plan." You finally manage to resolve the large machine in the middle of the room: it's a giant Christmas train! Elves are hurriedly cleaning, organizing, loading, and otherwise preparing the train for immediate departure.</p><br />
    <p>The Elf carefully leads you through the chaos. "There's an old rail network that reaches enough of the important facilities near here to get us what we need, if you're quick." Clearly, the Elves have already decided that <Glow>you</Glow> will be going on this mission.</p><br />
    <p>To save Christmas, the Elves need <Glow>you</Glow> to <Glow>return with the supplies they need by December 12th</Glow>.</p><br />
    <p>Collect stars by solving puzzles.  Two puzzles will be made available on each day; the second puzzle is unlocked when you complete the first.  Each puzzle grants <Glow color='yellow'>one star</Glow>. Good luck!</p><br />
    <p>There are <Glow>only six more types of things</Glow> that the Elves need to find and load on the train before it can depart. All of the crates, tanks, boxes, and bins are labeled with the ID number of the type of thing they contain; the Elves have even found <Glow>a list of each container's ID number</Glow> (your puzzle input) for you to reference.</p><br />
    <p>Unfortunately, although there was clearly a careful inventory management system at work here once, those records seem to have been lost, and so nobody remembers what each ID actually means.</p><br />
    <p>You approach a group of Elves searching for the <Glow>contraptions, gizmos, and apparatuses</Glow>. They have had no luck searching through the hundreds of crates, but one of the Elves seems to recall that they used to have <Glow>a lot</Glow> of apparatuses and gizmos <Glow>and</Glow> contraptions.</p><br />
    <p>Maybe there's a faster way to find what they're looking for: identify the <Glow>three most common</Glow> IDs in the list. For example:</p><br />
    <CodeBlock>
        57<br />
        57<br />
        55<br />
        57<br />
        76<br />
        78<br />
        57<br />
        45<br />
        43<br />
        78<br />
        43<br />
        76<br />
        43<br />
        78<br />
        57<br />
        45<br />
        57<br />
        76<br />
        43<br />
        43<br />
        76
    </CodeBlock><br />
    <p>In this list, the three most common IDs are <Code><Glow>76</Glow></Code>, <Code><Glow>57</Glow></Code>, and <Code><Glow>43</Glow></Code>. Surely, these are the IDs for the gizmos, contraptions, and apparatuses! (Multiplying these IDs together gives <Code><Glow>186276</Glow></Code>.)</p><br />
    <p>Analyze your list of IDs. <Glow>What do you get if you multiply together the three IDs which appear most often?</Glow></p>
</>);

export const part2Description = (<>
    <p>That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.</p><br />
    <p>While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: <Glow>thingamabobs, thingamajigs, and screws</Glow>. One of the Elves vaguely recalls her grandfather complaining about how he had to walk <Hidden content={`Uphill! Both ways! It's a magic shed.`}>all the way across the shed</Hidden> every time he needed a thingamajig, thingamabob, <Glow>or</Glow> a screw, since there were always so few containers of each.</p><br />
    <p>This time, you'll need to identify the <Glow>three least common</Glow> IDs in the list. In the example list above, the three least common IDs are <Code><Glow>45</Glow></Code>, <Code><Glow>78</Glow></Code>, and <Code><Glow>55</Glow></Code>; these multiply together to produce <Code><Glow>193050</Glow></Code>.</p><br />
    <p>Analyze your list of IDs again. <Glow>What do you get if you multiply together the three IDs which appear least often?</Glow></p>
</>);
