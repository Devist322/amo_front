define(["jquery"], function ($) {
  var CustomWidget = function () {
    var self = this;

    this.callbacks = {
      init: function () {
        return true;
      },
      render: function () {
        // Отрисовка виджета
        self.renderAnalytics();
        return true;
      },
      bind_actions: function () {
        return true;
      },
      leads: {
        selected: function () {
          // При выборе сделок пересчитать аналитику
          self.renderAnalytics();
        }
      }
    };

    // Функция аналитики
    self.renderAnalytics = function () {
      // Получаем выделенные сделки
      var selection = self.list_selected().selected || [];

      // Если в списке ничего не выделено — можно показать инфо по всем (по желанию)
      var count = selection.length;
      var sum = 0;

      // Считаем сумму, если есть поле "price"
      for (var i = 0; i < count; i++) {
        var deal = selection[i];
        sum += deal.price || 0;
      }

      // Отрисовываем в панельке
      var html = `
        <div class="analytics-widget">
          <div>${self.i18n("analytics.totalDeals")}: ${count}</div>
          <div>${self.i18n("analytics.totalSum")}: ${sum}</div>
        </div>
      `;

      self.render_template(
        {
          caption: { class_name: "analytics-widget" },
          body: html
        },
        {}
      );
    };

    return this;
  };

  return CustomWidget;
});

