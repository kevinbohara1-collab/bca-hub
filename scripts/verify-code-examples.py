"""Author-only verification of the reviewed teaching programs, never uploaded notes.

Run with: python scripts/verify-code-examples.py --reviewed
Requires Python 3 with numpy/pandas/matplotlib, a JDK, gcc, SPIM, and Rscript.
These tools are not needed to run BCA Hub or read the saved results.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import argparse
import hashlib
import json
import os
import re
import sqlite3
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--reviewed", action="store_true", help="Confirm the local programs have been reviewed before executing them")
if not parser.parse_args().reviewed:
    parser.error("Review all executable manuscript blocks first, then supply --reviewed.")


def key(language, program):
    value = 2166136261
    for byte in (language.lower() + "\n" + program.strip()).encode("utf-8"):
        value = ((value ^ byte) * 16777619) & 0xffffffff
    return f"{value:08x}-{len(program.strip().encode('utf-8'))}"


def run(args, folder, stdin=""):
    env = {**os.environ, "MPLBACKEND": "Agg", "MPLCONFIGDIR": str(folder / "mpl"), "PYTHONHASHSEED": "0"}
    proc = subprocess.run(args, cwd=folder, input=stdin, text=True, capture_output=True, timeout=35, env=env, check=True)
    return proc.stdout.rstrip()


def python_sample(program, folder):
    stdin, setup, extra = "", "", ""
    if 'input("Your name' in program: stdin = "Asha\n15\n"
    if 'input("Student name' in program: stdin = "Asha\n5\n"
    if 'input("Width:' in program: stdin = "2.5\n4\n"
    if 'open("marks.csv"' in program:
        csv = "name,mark\nAsha,70\nKiran,101\nMaya,absent\n"
        (folder / "marks.csv").write_text(csv)
        setup = "marks.csv:\n" + csv.strip()
    if program.startswith("def factorial"): extra = "print(factorial(3))"
    if "def fibonacci(" in program: extra += "\nprint(fibonacci(4))"
    if "def transitive(" in program: extra = "print(transitive([[1,1,0],[0,1,1],[0,0,1]]))"
    if "adj = [[]" in program: extra = "print(adj)\nprint(matrix)"
    if program.startswith("def maximum("): extra = "print(maximum([-4,-2,-9]))"
    if program.startswith("def summarize("): extra = "print(summarize([-4,-2,-9]))"
    if "def hanoi(" in program: extra = "print(gcd(48,18))\nprint(list(hanoi(3,'A','B','C')))"
    if "def circular_values(" in program:
        extra = "from types import SimpleNamespace\na,b=SimpleNamespace(value='A'),SimpleNamespace(value='B')\na.next,b.next=b,a\nprint(circular_values(a))"
    if "def remove_first(" in program: extra = "head=Node('A',Node('B',Node('C')))\nhead=remove_first(head,'A')\nprint(head.value,head.next.value)"
    if "def bisect(" in program: extra = "print(bisect(lambda x:x*x-2,1,2))"
    if "def lagrange(" in program: extra = "print(lagrange([0,1,2],[1,4,9],1.5))"
    if "def integrate(" in program: extra = "for rule in ['trap','1/3','3/8']:\n    print(rule,integrate(lambda x:x*x,0,2,6,rule))"
    if 'plt.show()' in program: setup = "Matplotlib uses its noninteractive Agg backend for this print verification."
    (folder / "example.py").write_text(program + "\n" + extra + "\n", encoding="utf-8")
    return {"runtime": "Python 3", "stdin": stdin.strip(), "setup": setup, "test": extra, "output": run([sys.executable,"example.py"],folder,stdin)}


def java_sample(program, folder):
    stdin, test, setup = "", "", ""
    if "public class Main" in program:
        name, stdin = "Main", "5\n"
    elif "class Demo" in program: name = "Demo"
    elif "class ReadNote" in program:
        name = "ReadNote"
        (folder / "notes.txt").write_text("BCA study session\nUnit complete\n")
        setup = "notes.txt contains two lines: BCA study session, then Unit complete."
    else:
        name = "ExampleRunner"
        if "class Member" in program: test = 'System.out.println(new Member().getName());\nSystem.out.println(new Member("Asha").getName());'
        elif "class Score" in program: test = 'Score a = new Score(50); Score b = a; b.setValue(70);\nSystem.out.println(a.getValue());'
        elif "interface Printable" in program: test = 'System.out.println(Printable.valid("Lab report"));\nnew Report().print();'
        else: raise ValueError("A reviewed Java harness is required")
        program += '\nclass ExampleRunner { public static void main(String[] args) {\n'+test+'\n}}\n'
    (folder / (name+".java")).write_text(program, encoding="utf-8")
    run(["javac", "-encoding", "UTF-8", name+".java"], folder)
    return {"runtime":"Java 17", "stdin":stdin.strip(), "setup":setup, "test":test, "output":run(["java", "-cp", ".", name],folder,stdin)}


def sql_sample(program):
    db=sqlite3.connect(":memory:")
    setup="Fresh SQLite database."
    if "CREATE TABLE marks" not in program and "FROM marks" in program:
        db.executescript("CREATE TABLE marks(student_id INTEGER,course TEXT,mark INTEGER,PRIMARY KEY(student_id,course));INSERT INTO marks VALUES(1,'IT',70),(2,'IT',80),(1,'Math',60);")
        setup="marks starts with the three records (1, IT, 70), (2, IT, 80), and (1, Math, 60) from the worked example."
    text,results="",[]
    for char in program:
        text+=char
        if char==";" and sqlite3.complete_statement(text):
            cur=db.execute(text)
            if cur.description:
                results.append(" | ".join(col[0] for col in cur.description))
                results.extend(" | ".join("NULL" if x is None else str(x) for x in row) for row in cur.fetchall())
            text=""
    if text.strip(): raise ValueError("Incomplete SQL statement")
    db.close()
    return {"runtime":"SQLite "+sqlite3.sqlite_version,"setup":setup,"output":"\n".join(results)}


outputs, audit = {}, []
for path in sorted((ROOT/'src/data/units').glob('semester-*/*.md')):
    for chapter in re.split(r'(?m)(?=^## \d+ \| )',path.read_text(encoding='utf-8')):
        if not chapter.strip():continue
        unit=int(chapter.split(' | ',1)[0].replace('## ',''))
        for language,program in re.findall(r'^```([^\n]*)\n([\s\S]*?)\n```',chapter,re.M):
            if language in ('flow','table'):continue
            with TemporaryDirectory(prefix='bca-example-') as tmp:
                folder=Path(tmp)
                if language=='python':result=python_sample(program,folder)
                elif language=='java':result=java_sample(program,folder)
                elif language=='sql':result=sql_sample(program)
                elif language=='c':
                    (folder/'example.c').write_text(program)
                    run(['gcc','-std=c11','-Wall','-Wextra','-Werror','example.c','-o','example'],folder)
                    result={'runtime':'C11 / GCC','stdin':'3 12 15.5 8','output':run([str(folder/'example')],folder,'3 12 15.5 8\n')}
                elif language=='r':
                    (folder/'example.R').write_text(program)
                    result={'runtime':'Rscript','output':run(['Rscript','--vanilla','example.R'],folder)}
                elif language=='text' and path.stem=='BCAC125' and '$t' in program:
                    register='$t1' if 'loop:' in program else '$t2'
                    harness=f'move $a0, {register}\nli $v0, 1\nsyscall\nli $v0, 10\nsyscall'
                    (folder/'example.s').write_text('.text\n.globl main\nmain:\n'+program+'\n'+harness+'\n')
                    output=run(['spim','-file','example.s'],folder)
                    result={'runtime':'SPIM (MIPS)','setup':'The snippet is placed at main; the test prints '+register+' and exits.','output':output.split('exceptions.s\n')[-1].strip()}
                    assert result['output'] in ('12','55'),output
                else:raise ValueError('No reviewed execution harness for '+language)
                identifier=key(language,program)
                assert identifier not in outputs and result['output'],(path,unit,identifier)
                outputs[identifier]={k:v for k,v in result.items() if v}
                audit.append({'course':path.stem,'unit':unit,'language':language,'key':identifier,'sourceSha256':hashlib.sha256(program.encode()).hexdigest()})
                print('Ran',path.stem,'unit',unit,language,identifier)
(ROOT/'src/data/exampleOutputs.json').write_text(json.dumps(outputs,ensure_ascii=False,indent=2)+'\n')
(ROOT/'reports').mkdir(exist_ok=True)
(ROOT/'reports/executed-examples.json').write_text(json.dumps(audit,indent=2)+'\n')
print('Recorded real output for',len(audit),'executable manuscript blocks. Inline fragments and fixed diagrams are not represented as standalone programs.')