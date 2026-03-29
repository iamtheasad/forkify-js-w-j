import View from './view';
import previewView from './previewView.js';

class ResultsView extends View {
  _parentElement = document.querySelector('.results');
  _errorMessage = 'No recipe found for your query! try again';
  _message = '';

  _generatMarkup() {
    return this._data.map(reuslt => previewView.render(reuslt, false)).join('');
  }
}

export default new ResultsView();
