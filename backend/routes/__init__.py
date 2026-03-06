from flask import Blueprint

translate_route = Blueprint('translate', __name__)
generate_route = Blueprint('generate', __name__)

from .translate import *
from .generate import *
