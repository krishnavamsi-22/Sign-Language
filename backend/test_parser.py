import os
import sys
import traceback

BASE_DIR = os.path.dirname(os.path.realpath(__file__))
os.environ['CLASSPATH'] = os.path.join(BASE_DIR, 'stanford-parser-full-2018-10-17')
os.environ['STANFORD_MODELS'] = os.path.join(BASE_DIR, 'stanford-parser-full-2018-10-17/edu/stanford/nlp/models/lexparser/englishPCFG.ser.gz')

from nltk.parse.stanford import StanfordParser

def run_test():
    try:
        input_string = ["hello", "world"]
        parser = StanfordParser()
        print("StanfordParser initialized")
        possible_parse_tree_list = [tree for tree in parser.parse(input_string)]
        print("Success:", possible_parse_tree_list)
    except Exception as e:
        print("Exception caught:")
        traceback.print_exc()

if __name__ == "__main__":
    run_test()
