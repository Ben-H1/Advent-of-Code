import Code from '@components/text/Code';
import CodeBlock from '@components/text/CodeBlock';
import Glow from '@components/text/Glow';
import Hidden from '@components/text/Hidden';
import Link from '@components/text/Link';

export const part1Description = (<>
    <p>The train comes to a stop in a large, misty forest. The Elves are here for <Glow>petrichor</Glow>, and they need the highest quality petrichor possible. The best petrichor comes from natural forests, but the Elves are having trouble remembering whether this part of the forest is <Link link='https://en.wikipedia.org/wiki/Old-growth_forest'>natural</Link> or <Link link='https://en.wikipedia.org/wiki/Tree_plantation'>artificial</Link>.</p><br />
    <p>The local <Link link='https://en.wikipedia.org/wiki/Afforestation'>afforestation</Link> protocols call for trees in artificial forests to be somewhat evenly spaced, causing them to sometimes appear in predictable arrangements. Even if the forest has been left unattended for a while, these predictable arrangements can sometimes still be detected.</p><br />
    <p>That's where you come in. The Elves hand you a map of all of the trees in the area (your puzzle input).</p><br />
    <p>The map is a grid where each position either contains a tree (<Code>#</Code>) or just ground (<Code>.</Code>). Your job is to count the number of times that four trees occur exactly at the four corners of a grid-aligned <Link link='https://en.wikipedia.org/wiki/Square'>square</Link>.</p><br />
    <p>For example, each of these small maps contains one square:</p><br />
    <CodeBlock>
        #...#<br />
        .....<br />
        .....<br />
        .....<br />
        #...#
    </CodeBlock><br />
    <CodeBlock>
        .#..#<br />
        .....<br />
        .....<br />
        .#..#<br />
        .....
    </CodeBlock><br />
    <CodeBlock>
        .....<br />
        .....<br />
        .##..<br />
        .##..<br />
        .....
    </CodeBlock><br />
    <CodeBlock>
        #.###<br />
        .<Glow>#</Glow>#.<Glow>#</Glow><br />
        ##.##<br />
        .#.#.<br />
        .<Glow>#</Glow>#.<Glow>#</Glow>
    </CodeBlock><br />
    <p>These maps each contain two squares:</p><br />
    <CodeBlock>
        #..#<br />
        .##.<br />
        .##.<br />
        #..#
    </CodeBlock><br />
    <CodeBlock>
        #...#<br />
        .....<br />
        ..#.#<br />
        .....<br />
        #.#.#
    </CodeBlock><br />
    <CodeBlock>
        #...#..<br />
        .......<br />
        ..#...#<br />
        .......<br />
        #...#..<br />
        .......<br />
        ..#...#
    </CodeBlock><br />
    <CodeBlock>
        .##..<br />
        .##.#<br />
        .....<br />
        #.##.<br />
        ..##.
    </CodeBlock><br />
    <p>This map contains <Code><Glow>5</Glow></Code> squares (four small and one large):</p><br />
    <CodeBlock>
        #.#.#<br />
        .....<br />
        #.#.#<br />
        .....<br />
        #.#.#
    </CodeBlock><br />
    <p>This map contains <Code><Glow>30</Glow></Code> squares:</p><br />
    <CodeBlock>
        #####<br />
        #####<br />
        #####<br />
        #####<br />
        #####
    </CodeBlock><br />
    <p>Analyze your map of all the trees in the area. <Glow>How many squares does the map contain?</Glow></p>
</>);

export const part2Description = (<>
    <p>As you're finishing your analysis, one of the Elves points out that the local afforestation protocols don't actually require that the trees be planted in a grid-aligned way. The resulting squares might be <Glow>rotated</Glow>!</p><br />
    <p>Your job is once again to count squares, but now, you'll need to include squares at any rotation. For example, these maps each contain one square:</p><br />
    <CodeBlock>
        #...#<br />
        .....<br />
        .....<br />
        .....<br />
        #...#
    </CodeBlock><br />
    <CodeBlock>
        .#...<br />
        ....#<br />
        .....<br />
        #....<br />
        ...#.
    </CodeBlock><br />
    <CodeBlock>
        ..#..<br />
        .....<br />
        #...#<br />
        .....<br />
        ..#..
    </CodeBlock><br />
    <CodeBlock>
        ....#..<br />
        .......<br />
        #......<br />
        .......<br />
        ......#<br />
        .......<br />
        ..#....
    </CodeBlock><br />
    <p>These maps each contain <Code><Glow>6</Glow></Code> squares (four small squares, a <Hidden content='What do you call a psychic Dwarf who has escaped from prison? A small medium at large!'>medium</Hidden> square, and a large square):</p><br />
    <CodeBlock>
        #..#..#<br />
        .......<br />
        .......<br />
        #..#..#<br />
        .......<br />
        .......<br />
        #..#..#
    </CodeBlock><br />
    <CodeBlock>
        ..#....<br />
        ....#..<br />
        .#....#<br />
        ...#...<br />
        #....#.<br />
        ..#....<br />
        ....#..
    </CodeBlock><br />
    <p>This map contains <Code><Glow>5</Glow></Code> squares:</p><br />
    <CodeBlock>
        #.###<br />
        .##.#<br />
        ##.##<br />
        .#.#.<br />
        .##.#
    </CodeBlock><br />
    <p>This map contains <Code><Glow>196</Glow></Code> squares:</p><br />
    <CodeBlock>
        #######<br />
        #######<br />
        #######<br />
        #######<br />
        #######<br />
        #######<br />
        #######
    </CodeBlock><br />
    <p>Analyze your map again. Allowing for rotated squares, <Glow>how many squares does the map contain?</Glow></p>
</>);
