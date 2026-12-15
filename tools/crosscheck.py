"""Compare selected course solutions to independent small-instance oracles.

No connectivity, account, or grading service is involved. The only programs
compiled and executed here are the bundled lesson solutions.
"""
import io
import json
import os
import random
import subprocess
import sys
from collections import Counter
from contextlib import redirect_stdout
from functools import cache
from itertools import combinations, combinations_with_replacement, permutations, product
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
COURSE = json.loads(subprocess.check_output([
    'node', '--input-type=module', '-e',
    'import {tasks} from "./docs/course/index.js"; console.log(JSON.stringify(tasks))'
], cwd=ROOT, text=True))
TASKS = {t['id']:t for t in COURSE}
RAND = random.Random(781297)
rand = RAND.randint
checked = Counter()


def line(items):
    return ' '.join(map(str, items))


def rows(items):
    return '\n'.join(map(line, items))


@cache
def program(key):
    source = TASKS[key]['solution']
    if TASKS[key]['lang'] == 'cpp':
        binary = Path(temp) / key
        subprocess.run([os.environ.get('CXX','c++'), '-std=c++17', '-x','c++','-','-o',binary],
                       input=source, check=True, text=True, timeout=45)
        return lambda data: subprocess.check_output([binary], input=data+'\n', text=True, timeout=5)
    code = compile(source, key, 'exec')
    def execute(data):
        original = sys.stdin
        output = io.StringIO()
        try:
            sys.stdin = io.StringIO(data+'\n')
            with redirect_stdout(output):
                exec(code, {'__name__':'__main__'})
        finally:
            sys.stdin = original
        return output.getvalue()
    return execute


def check(key, data, want, count=1):
    actual = program(key)(data)
    if actual.split() != str(want).split():
        raise AssertionError(f'{key}\ninput: {data[:500]}\nexpected: {str(want)[:500]}\ngot: {actual[:500]}')
    checked[key] += count


def batch(key, instances, limit=10):
    for i in range(0, len(instances), limit):
        block = instances[i:i+limit]
        check(key, str(len(block))+'\n'+'\n'.join(a for a,b in block),
              '\n'.join(str(b) for a,b in block),len(block))


def mixed():
    rng = random.Random(4921)
    # Search for the record as a subsequence of complete performances.
    for order in ('abcdefghijklmnopqrstuvwxyz', 'bacdefghijklmnopqrstuvwxyz'):
        for size in range(1, 6):
            for seq in product('abc', repeat=size):
                for times in range(1, size+1):
                    stream = iter(order * times)
                    if all(letter in stream for letter in seq):
                        break
                check('uddered', order+'\n'+''.join(seq), times)

    for a,b,c in combinations_with_replacement(range(1, 9), 3):
        values = [a,b,c,a+b,b+c,a+c,a+b+c]
        rng.shuffle(values)
        check('abcs', line(values), line((a,b,c)))

    for _ in range(150):
        n = rng.randint(1, 9)
        claims = [(rng.choice('GL'),rng.randrange(11)) for i in range(n)]
        # Check every integer and half-integer, including beyond both extremes.
        best = min(sum(x>2*p if side=='L' else x<2*p for side,p in claims)
                   for x in range(-1,22))
        check('liars', f'{n}\n'+rows(claims), best)

        end = rng.randint(n, 50)
        days = sorted(rng.sample(range(1,end+1),n))
        loads = {day:rng.randint(1,6) for day in days}
        stock = eaten = 0
        for day in range(1,end+1):
            stock += loads.get(day,0)
            if stock:
                stock -= 1
                eaten += 1
        check('hungry', f'{n} {end}\n'+rows(loads.items()), eaten)

        closing, travel = [[rng.randint(1,20) for i in range(n)] for _ in range(2)]
        qs = [(rng.randint(1,n),rng.randint(1,20)) for i in range(15)]
        ok = ['YES' if sum(s+t<c for t,c in zip(travel,closing))>=v else 'NO' for v,s in qs]
        check('productive', f'{n} {len(qs)}\n{line(closing)}\n{line(travel)}\n'+rows(qs),line(ok),len(qs))

    # Generate all small target lists and count changed positions directly.
    for n in range(1,5):
        variants = list(product(range(n+1),repeat=n))
        goals = [next(i for i in range(n+1) if i not in row) for row in variants]
        for a in variants:
            cost = [n]*(n+1)
            for b,i in zip(variants, goals):
                cost[i] = min(cost[i],sum(x!=y for x,y in zip(a,b)))
            check('mex', f'{n}\n'+line(a), line(cost), n+1)

    # Enumerate reachable paintings without consulting the target. Each
    # placement either contributes its entire impression or is left unused.
    stamps = []
    for n,k in [(2,1),(2,2),(3,2),(3,3)]:
        patterns = list(product('.*',repeat=k*k))
        targets = list(product('.*',repeat=n*n))
        if n==3:
            patterns = rng.sample(patterns,min(35,len(patterns)))
            targets = rng.sample(targets,35)
        for stamp in patterns:
            shape = [''.join(stamp[i:i+k]) for i in range(0,k*k,k)]
            original = '\n'.join(shape)
            outcomes = {frozenset()}
            for _ in range(4):
                for r,c in product(range(n-k+1),repeat=2):
                    mark = {(r+i)*n+c+j for i,j in product(range(k),repeat=2) if shape[i][j]=='*'}
                    outcomes |= {s.union(mark) for s in outcomes}
                shape = list(zip(*shape[::-1]))
            for target in targets:
                black = frozenset(i for i,x in enumerate(target) if x=='*')
                grid = '\n'.join(''.join(target[i:i+n]) for i in range(0,n*n,n))
                stamps.append((f'\n{n}\n{grid}\n{k}\n{original}', 'YES' if black in outcomes else 'NO'))
    batch('stamp-grid', stamps, 100)
    for n in range(3,11):
        for s in map(''.join,product('GH',repeat=n)):
            count = sum(s[i:j].count('G') in (1,j-i-1) for i in range(n) for j in range(i+3,n+1))
            check('lonely', f'{n}\n{s}', count)


def bronze():
    # Enumerate every possible before/after history on a 2x2 sky, including
    # stars lost at the boundary. Then check all 81 composite pictures.
    images=[]
    for a,b in product(range(3),repeat=2):
        best={}
        for cells in product(range(3), repeat=4):
            sky=[int(c>0) for c in cells]
            for i,c in enumerate(cells):
                row,col=divmod(i,2)
                if c==2 and row+b<2 and col+a<2:
                    sky[i+2*b+a]+=1
            key=''.join('WGB'[x] for x in sky)
            best[key]=min(best.get(key,5),sum(c>0 for c in cells))
        for s in map(''.join,product('WGB',repeat=4)):
            images.append((f'2 {a} {b}\n{s[:2]}\n{s[2:]}', best.get(s,-1)))
    batch('stars',images,100)
    chips=[]
    for A,B,a,b,f in product(range(3),range(4),range(1,5),range(1,5),range(6)):
        x=0
        while any(A+i+(B+x-i)//b*a<f for i in range(x+1)):
            x+=1
        chips.append((line((A,B,a,b,f)),x))
    batch('chips',chips,500)
    for n in (2,3,4):
        cells=list(product(range(n),repeat=3));RAND.shuffle(cells)
        holes=set();answers=[]
        for cell in cells:
            holes.add(cell)
            count=0
            for axis in range(3):
                for first,second in product(range(n),repeat=2):
                    rod=[]
                    for x in range(n):
                        p=[first,second];p.insert(axis,x);rod.append(tuple(p))
                    count+=all(p in holes for p in rod)
            answers.append(count)
        check('cheese',f'{n} {len(cells)}\n'+rows(cells),line(answers),len(cells))
    for _ in range(45):
        n=rand(3,8);k=rand(1,26)
        moves=[RAND.sample(range(n),3) for i in range(k)]
        scores=Counter(sum(s[x]+s[y]+s[z]=='MOO' for x,y,z in moves) for s in product('MO',repeat=n))
        check('hunt',f'{n} {k}\n'+rows([[i+1 for i in move] for move in moves]),f'{max(scores)} {scores[max(scores)]}')
        prices=sorted(RAND.sample(range(1,36),rand(1,5)))
        dp=[0]
        for need in range(1,32):
            dp.append(min(cost+dp[max(0,need-2**i)] for i,cost in enumerate(prices)))
        check('milk',f'{len(prices)} 31\n{line(prices)}\n'+'\n'.join(map(str,range(1,32))),line(dp[1:]),31)
        a=[rand(1,n) for i in range(n)]
        check('moos',f'{n}\n'+line(a),len({(x,y) for x,y,z in combinations(a,3) if x!=y==z}))
    for n in range(1,9):
        for target in map(''.join,product('MO',repeat=n)):
            result=program('typing')(f'1 1\n{n}\n{target}').split()
            assert result[0]=='YES' and len(result[1])==n
            s=''
            for key in result[1]:
                if key=='O':s=s.translate(str.maketrans('MO','OM'))
                s+=key
            assert s==target
            checked['typing']+=1
    for n in range(1,7):
        for blocks in product(('COW','OWC','WCO'),repeat=n):
            s=''.join(blocks);parts=program('splits-full')(f'1 0\n{n}\n{s}').split()
            moves=int(parts[0]);h=len(s)//2
            assert moves==(-1 if n%2 else 1 if s[:h]==s[h:] else 2)
            if moves>0:
                assert len(parts)==len(s)+1
                for group in range(1,moves+1):
                    v=''.join(c for c,x in zip(s,parts[1:]) if x==str(group))
                    assert v and v[:len(v)//2]*2==v
            checked['splits-full']+=1


def silver():
    # Test ordered and unordered assignments, without using the greedy rules.
    for _ in range(34):
        n=rand(2,8);a=[rand(1,10) for i in range(n)]
        threshold=rand(1,20)
        check('at-most',f'{n} {threshold}\n'+line(a),sum(x+y<=threshold for x,y in combinations(a,2)))
        m=rand(1,3);c=rand((n+m-1)//m,n)
        smallest=10**9
        for model in product(range(m),repeat=n):
            if max(Counter(model).values())>c:continue
            groups=[[x for x,j in zip(a,model) if j==i] for i in set(model)]
            smallest=min(smallest,max(max(g)-min(g) for g in groups))
        check('convention',f'{n} {m} {c}\n'+line(a),smallest)
        queries=[(rand(1,n),rand(1,13)) for i in range(15)]
        ans=[]
        for i,x in queries:
            v=a.copy();v[i-1]=x
            ans.append(sum(j*y for j,y in enumerate(sorted(v),1)))
        check('milk-sum',f'{n}\n{line(a)}\n{len(queries)}\n'+rows(queries),line(ans),len(queries))
        k=rand(2,n);pts=RAND.sample(range(45),n)
        check('sensors',f'{n} {k}\n'+line(pts),max(min(abs(x-y) for x,y in combinations(s,2)) for s in combinations(pts,k)))
        times=[rand(0,10) for i in range(4)]
        windows=[sorted((rand(0,10),rand(0,10))) for i in range(n)]
        def match(i,remaining):
            if i==len(times):return 0
            return max([match(i+1,remaining)]+[1+match(i+1,remaining-{j}) for j in remaining if windows[j][0]<=times[i]<=windows[j][1]])
        check('helpcross',f'{len(times)} {n}\n'+'\n'.join(map(str,times))+'\n'+rows(windows),match(0,set(range(n))))
        if n%2==0:
            def match_pairs(items):
                if not items:return 0
                return min(max(items[0]+items[j],match_pairs(items[1:j]+items[j+1:])) for j in range(1,len(items)))
            freq=Counter(a)
            check('paired',str(len(freq))+'\n'+rows((num,t) for t,num in freq.items()),match_pairs(a))
        n=rand(2,7)
        dest=[RAND.choice([j for j in range(n) if j!=i]) for i in range(n)]
        v=[rand(0,15) for i in range(n)]
        def visits(order):
            left=set()
            score=0
            for i in order:
                if dest[i] not in left:
                    left.add(i)
                    score+=v[i]
            return score
        best=max(map(visits,permutations(range(n))))
        check('visits-silver',str(n)+'\n'+rows((u+1,w) for u,w in zip(dest,v)),best)
    lineups=[]
    for n in range(1,8):
        for _ in range(20):
            a=[rand(1,n) for j in range(n)];b=[rand(1,n) for j in range(n)]
            data=f'{n}\n{line(a)}\n{line(b)}'
            counts=[0]*(n+1)
            for i,j in combinations(range(n+1),2):
                changed=a[:i]+a[i:j][::-1]+a[j:]
                counts[sum(x==y for x,y in zip(changed,b))]+=1
            check('checkups',data,line(counts))
            check('silver-checkups',data,sum(j*c for j,c in enumerate(counts)))
            best=[]
            for i in range(n):
                for j in range(i+1):
                    moved=a[:j]+[a[i]]+a[j:i]+a[i+1:]
                    for mask in range(1,1<<n):
                        best=max(best,[x for j,x in enumerate(moved) if mask>>j&1])
            lineups.append((f'{n}\n'+line(a),line(best)))
    batch('best-line',lineups,50)


def papers():
    @cache
    def game(a):
        if len(a)==1:return a[0]
        if len(a)%2==0:
            return max(game(a[:i]+(a[i]+a[i+1],)+a[i+2:]) for i in range(len(a)-1))
        return min(game(a[:-1]),game(a[1:]))
    cakes=[];forests=[];reactors=[]
    for _ in range(72):
        n=2*rand(1,4);a=tuple(rand(1,15) for i in range(n));best=game(a)
        cakes.append((f'{n}\n'+line(a),f'{best} {sum(a)-best}'))
        x=[rand(-5,5) for i in range(n)]
        rules=[]
        for i in range(rand(1,7)):
            l,r=sorted(RAND.choices(x,k=2));rules.append((l,r,rand(1,sum(l<=v<=r for v in x))))
        ans=max(n-len(s) for j in range(n+1) for s in combinations(x,j) if all(sum(l<=v<=r for v in s)>=t for l,r,t in rules))
        forests.append((f'{n} {len(rules)}\n{line(x)}\n'+rows(rules),ans))
        # A component of at most three devices with |z| <= 2 needs no
        # free variable outside [-6,6] to maximize overlap on [-2,2].
        n=rand(1,3);bounds=[sorted([rand(-2,2),rand(-2,2)]) for i in range(n)]
        rules=[(rand(1,n),rand(1,n),rand(-2,2)) for i in range(rand(0,4))]
        best=max((sum(l<=x<=h for x,(l,h) in zip(a,bounds)) for a in product(range(-9,10),repeat=n)
                  if all(a[i-1]+a[j-1]==z for i,j,z in rules)),default=-1)
        reactors.append((f'{n} {len(rules)}\n'+rows(zip(*bounds))+'\n'+rows(rules),best))
    batch('cake',cakes);batch('forest',forests);batch('reactor',reactors)
    queries=[];answers=[];cows=[]
    for t in range(151):
        if t:cows.insert(t//2,cows.pop(0))
        cows.append(t)
        for j,c in enumerate(cows):
            queries.extend([(1,c,t),(2,j,t)]);answers.extend([j,c])
    check('line-queries',str(len(queries))+'\n'+rows(queries),line(answers),len(queries))
    windows=[]
    for n in range(1,9):
        for k in range(1,n+1):
            outcomes={}
            for s in product(range(2),repeat=n):
                pattern=''.join(str(sum(s[i:i+k])%2) for i in range(n-k+1))
                outcomes.setdefault(pattern,[]).append(sum(s))
            for s,values in outcomes.items():
                windows.append((f'{n} {k}\n{s}',f'{min(values)} {max(values)}'))
    batch('window-sum',windows,500)
    # Enumerate every possible completion, then follow arrows from every cell.
    directions={'D':(1,0),'U':(-1,0),'R':(0,1),'L':(0,-1)}
    for _ in range(32):
        cells=list(product(range(2),repeat=2));RAND.shuffle(cells)
        placed={};steps=[];answers=[]
        for i,(y,x) in enumerate(cells):
            d=RAND.choice(list(directions));placed[y,x]=d;steps.append((y+1,x+1,d))
            best=4
            for completion in product(directions,repeat=3-i):
                arrows={**placed,**dict(zip(cells[i+1:],completion))};bad=0
                for v in cells:
                    seen=set()
                    while v in arrows and v not in seen:
                        seen.add(v);dy,dx=directions[arrows[v]];v=v[0]+dy,v[1]+dx
                    bad+=v in seen
                best=min(best,bad)
            answers.append(best)
        check('belts','2 4\n'+rows(steps),line(answers),4)



def extra():
    # Enumerate completions rather than relying on the parity derivation.
    for n in range(1,8):
        for pattern in product('BEF',repeat=n):
            scores=set()
            for choices in product('BE',repeat=pattern.count('F')):
                choice=iter(choices)
                text=[next(choice) if c=='F' else c for c in pattern]
                scores.add(sum(a==b for a,b in zip(text,text[1:])))
            check('extra-1323',f'{n}\n{"".join(pattern)}',line([len(scores),*sorted(scores)]))
    instances=[]
    for x in range(1,3001):
        v,steps=x,0
        while v:
            if set(str(v))<=set('01'):
                v-=1
            else:
                v=int(''.join(str(int(c)%2) for c in str(v)))
            steps+=1
        instances.append((str(x),steps))
    batch('extra-1588',instances,500)
    # Compare direct and stepwise decimal rounding at every small boundary.
    count=0
    instances=[]
    for x in range(2,5001):
        power=1
        staged=x
        while power<x:
            power*=10
            staged=(staged+power//2)//power*power
        count+=staged!=(x+power//2)//power*power
        instances.append((str(x),count))
    batch('extra-1443',instances,500)
    rng=random.Random(6189)
    for _ in range(120):
        n=rng.randint(2,7)
        s='GH'+''.join(rng.choices('GH',k=n-2))
        s=''.join(rng.sample(s,n))
        end=[rng.randrange(i,n) for i in range(n)]
        def legal(i,j):
            return i<=j<=end[i] or all(i<=k<=end[i] for k in range(n) if s[k]==s[i])
        pairs=sum(legal(i,j) and legal(j,i) for i,j in combinations(range(n),2) if s[i]!=s[j])
        if pairs:
            check('extra-1275',f'{n}\n{s}\n'+line(x+1 for x in end),pairs)
        cells=rng.sample(list(product(range(5),repeat=2)),n)
        totals=[]
        for k in range(1,n+1):
            seen=set(cells[:k])
            totals.append(sum(sum((x+dx,y+dy) in seen for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)))==3 for x,y in seen))
        check('extra-1108',str(n)+'\n'+rows(cells),line(totals),n)
        cows=rng.choices(range(1,6),k=n)
        stalls=rng.choices(range(1,6),k=n)
        ways=sum(all(a<=b for a,b in zip(cows,p)) for p in permutations(stalls))
        check('extra-1085',f'{n}\n{line(cows)}\n{line(stalls)}',ways)
        k=rng.randint(1,n)
        grid=[[0]*n for i in range(n)]
        updates=[]
        best=[]
        for t in range(6):
            i,j=rng.randrange(n),rng.randrange(n)
            grid[i][j]+=rng.randint(1,9)
            updates.append((i+1,j+1,grid[i][j]))
            best.append(max(sum(sum(row[y:y+k]) for row in grid[x:x+k])
                            for x,y in product(range(n+1-k),repeat=2)))
        check('extra-1541',f'{n} {k}\n6\n'+rows(updates),line(best),6)
    circular=[]
    bakery=[]
    for _ in range(150):
        n=rng.randint(1,8)
        m=rng.randint(1,12)
        a=rng.choices(range(25),k=n)
        circular.append((f'{n} {m}\n{line(a)}',min(sum(min((x-r)%m,(r-x)%m) for x in a) for r in range(m))))
        c,u=rng.randint(1,9),rng.randint(1,9)
        orders=[(a,b,a+b+rng.randint(0,50)) for a,b in rng.choices(list(product(range(1,7),repeat=2)),k=n)]
        best=min(c+u-x-y for x in range(1,c+1) for y in range(1,u+1)
                 if all(a*x+b*y<=z for a,b,z in orders))
        bakery.append((f'{n} {c} {u}\n'+rows(orders),best))
    batch('extra-1471',circular)
    batch('extra-1302',bakery)
    for n in range(1,8):
        for _ in range(8):
            points=list(zip(range(n),rng.sample(range(n),n)))
            sets={frozenset()}
            for l,r in combinations_with_replacement(range(n),2):
                for b,t in combinations_with_replacement(range(n),2):
                    sets.add(frozenset((x,y) for x,y in points if l<=x<=r and b<=y<=t))
            check('extra-1063',str(n)+'\n'+rows(points),len(sets))
            patience=rng.choices(range(n+1),k=n)
            def queue_size(order):
                size=0
                for w in order:
                    if size<=w: size+=1
                return size
            check('extra-835',str(n)+'\n'+line(patience),min(map(queue_size,permutations(patience))))


if __name__=='__main__':
    with TemporaryDirectory(prefix='usaco-oracles-') as temp:
        mixed();bronze();silver();papers();extra()
    print(f'{sum(checked.values())} small-case comparisons across {len(checked)} problems passed.')
